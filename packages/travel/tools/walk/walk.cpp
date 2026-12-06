// Walking yards between points on a TrinityCore navmesh: Dijkstra over polygons, then a string-pulled corridor.
// Build: c++ -O2 -std=c++20 -I <Detour/Include> walk.cpp <libDetour.a> -o walk
#include <algorithm>
#include <DetourCommon.h>
#include <DetourNavMesh.h>
#include <DetourNavMeshQuery.h>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <filesystem>
#include <fstream>
#include <iostream>
#include <queue>
#include <sstream>
#include <unordered_map>
#include <string>
#include <vector>

namespace fs = std::filesystem;

struct MeshHeader { uint32_t magic, version; dtNavMeshParams params; uint32_t offmesh; };
struct TileHeader { uint32_t magic, dtVersion, mmapVersion, size; char liquids, pad[3]; };
struct Point { std::string id; float pos[3]; dtPolyRef ref = 0; float snap = -1; };
// Elevators and the like: two landings joined by a ride of fixed seconds, both ways.
struct Link { Point end[2]; float secs; };
constexpr float RUN = 7.0f;

// Area flags from TrinityCore's mmaps: ground 1, steep ground 2, water 4, magma or slime 8, under liquid 0x40.
#ifndef WALKABLE_FLAGS
#define WALKABLE_FLAGS (1 | 4)
#endif
constexpr uint16_t WALKABLE = WALKABLE_FLAGS;
// Steep ground can be slid down but not climbed, so walks are directional.
constexpr bool DOWNHILL = true;
// Route choice only: run 7 yd/s against swim 4.72; yards are reported apart so speeds apply later.
constexpr float SWIM = 1.5f;

static dtNavMesh* load(const fs::path& dir, int map) {
  char name[32];
  std::snprintf(name, sizeof name, "%04d.mmap", map);
  std::ifstream in(dir / name, std::ios::binary);
  MeshHeader h{};
  if (!in.read(reinterpret_cast<char*>(&h), sizeof h)) return nullptr;
  auto* nav = dtAllocNavMesh();
  if (dtStatusFailed(nav->init(&h.params))) return nullptr;
  std::snprintf(name, sizeof name, "%04d_", map);
  for (auto& e : fs::directory_iterator(dir)) {
    auto f = e.path().filename().string();
    if (f.rfind(name, 0) != 0 || e.path().extension() != ".mmtile") continue;
    std::ifstream t(e.path(), std::ios::binary);
    TileHeader th{};
    t.read(reinterpret_cast<char*>(&th), sizeof th);
    auto* data = static_cast<unsigned char*>(dtAlloc(th.size, DT_ALLOC_PERM));
    t.read(reinterpret_cast<char*>(data), th.size);
    if (dtStatusFailed(nav->addTile(data, th.size, DT_TILE_FREE_DATA, 0, nullptr))) std::cerr << "bad tile " << f << "\n";
  }
  return nav;
}

// Dense polygon indices: base[tile] + poly.
struct Graph {
  const dtNavMesh* nav;
  std::vector<int> base;
  std::vector<float> centre;
  std::vector<dtPolyRef> refs;
  explicit Graph(const dtNavMesh* n) : nav(n) {
    for (int i = 0, k = 0; i < nav->getMaxTiles(); i++) {
      base.push_back(k);
      const dtMeshTile* t = nav->getTile(i);
      if (!t->header) continue;
      for (int p = 0; p < t->header->polyCount; p++, k++) {
        const dtPoly& poly = t->polys[p];
        float c[3] = {0, 0, 0};
        for (int v = 0; v < poly.vertCount; v++) dtVadd(c, c, &t->verts[poly.verts[v] * 3]);
        dtVscale(c, c, 1.0f / poly.vertCount);
        centre.insert(centre.end(), c, c + 3);
        refs.push_back(nav->getPolyRefBase(t) | p);
      }
    }
  }
  // Connected areas (ignoring slope direction) and their sizes, to keep points off roofs and ledges.
  std::vector<int> area, size;
  std::vector<Link> links;
  std::unordered_map<int, std::vector<int>> jumps; // polygon to link * 2 + end
  void link(const Link& l) {
    for (int e = 0; e < 2; e++) jumps[index(l.end[e].ref)].push_back((int)links.size() * 2 + e);
    links.push_back(l);
  }
  void components() {
    area.assign(refs.size(), -1);
    std::vector<int> stack;
    for (int s = 0; s < (int)refs.size(); s++) {
      if (area[s] >= 0) continue;
      int id = (int)size.size(), n = 0;
      area[s] = id, stack.push_back(s);
      while (!stack.empty()) {
        int u = stack.back();
        stack.pop_back(), n++;
        const dtMeshTile* t;
        const dtPoly* p;
        nav->getTileAndPolyByRefUnsafe(refs[u], &t, &p);
        for (unsigned k = p->firstLink; k != DT_NULL_LINK; k = t->links[k].next) {
          int v = index(t->links[k].ref);
          if (area[v] < 0) area[v] = id, stack.push_back(v);
        }
      }
      size.push_back(n);
    }
  }
  int index(dtPolyRef ref) const {
    unsigned salt, it, ip;
    nav->decodePolyId(ref, salt, it, ip);
    return base[it] + ip;
  }
  // Best cost from src to every polygon, and the polygon each was reached from.
  // via: the link end a polygon was reached through (link * 2 + end), or -1.
  void dijkstra(const Point& src, std::vector<double>& cost, std::vector<int>& from, std::vector<int>& via) const {
    cost.assign(refs.size(), INFINITY);
    from.assign(refs.size(), -1);
    via.assign(refs.size(), -1);
    using Item = std::pair<double, int>;
    std::priority_queue<Item, std::vector<Item>, std::greater<>> open;
    int s = index(src.ref);
    cost[s] = dtVdist(src.pos, &centre[s * 3]);
    open.push({cost[s], s});
    while (!open.empty()) {
      auto [d, u] = open.top();
      open.pop();
      if (d > cost[u]) continue;
      const dtMeshTile* t;
      const dtPoly* poly;
      nav->getTileAndPolyByRefUnsafe(refs[u], &t, &poly);
      for (unsigned k = poly->firstLink; k != DT_NULL_LINK; k = t->links[k].next) {
        const dtLink& l = t->links[k];
        const dtMeshTile* nt;
        const dtPoly* np;
        nav->getTileAndPolyByRefUnsafe(l.ref, &nt, &np);
        bool down = centre[l.ref ? index(l.ref) * 3 + 1 : 0] <= centre[u * 3 + 1];
        if (!(np->flags & WALKABLE) && !(DOWNHILL && (np->flags & 2) && down)) continue;
        const float* va = &t->verts[poly->verts[l.edge] * 3];
        const float* vb = &t->verts[poly->verts[(l.edge + 1) % poly->vertCount] * 3];
        float lo = 0, hi = 1, a[3], b[3], mid[3];
        if (l.side != 0xff) lo = l.bmin / 255.0f, hi = l.bmax / 255.0f;
        dtVlerp(a, va, vb, lo);
        dtVlerp(b, va, vb, hi);
        dtVlerp(mid, a, b, 0.5f);
        int v = index(l.ref);
        float w = (np->getArea() == 9 ? SWIM : 1.0f);
        double c = d + w * (dtVdist(&centre[u * 3], mid) + dtVdist(mid, &centre[v * 3]));
        if (c < cost[v]) cost[v] = c, from[v] = u, via[v] = -1, open.push({c, v});
      }
      if (auto j = jumps.find(u); j != jumps.end())
        for (int le : j->second) {
          const Link& l = links[le / 2];
          int far = 1 - le % 2, v = index(l.end[far].ref);
          double c = d + l.secs * RUN;
          if (c < cost[v]) cost[v] = c, from[v] = u, via[v] = (le / 2) * 2 + far, open.push({c, v});
        }
    }
  }
};

static void snap(const dtNavMeshQuery& q, const dtQueryFilter& f, Point& p) {
  const float near[3] = {4, 8, 4}, wide[3] = {12, 40, 12};
  float out[3];
  if (dtStatusFailed(q.findNearestPoly(p.pos, near, &f, &p.ref, out)) || !p.ref) q.findNearestPoly(p.pos, wide, &f, &p.ref, out);
  if (p.ref) p.snap = dtVdist(p.pos, out), dtVcopy(p.pos, out);
}

// A point on a small island (under ISLAND polygons) moves to the nearest polygon of a large area within reach.
constexpr int ISLAND = 1000;
static void island(const dtNavMeshQuery& q, const dtQueryFilter& f, const Graph& g, Point& p) {
  if (g.size[g.area[g.index(p.ref)]] >= ISLAND) return;
  const float ext[3] = {20, 30, 20};
  dtPolyRef found[512];
  int n = 0;
  q.queryPolygons(p.pos, ext, &f, found, &n, 512);
  float best = INFINITY, at[3], c[3];
  dtPolyRef pick = 0;
  for (int i = 0; i < n; i++) {
    if (g.size[g.area[g.index(found[i])]] < ISLAND) continue;
    q.closestPointOnPoly(found[i], p.pos, c, nullptr);
    if (float d = dtVdist(p.pos, c); d < best) best = d, pick = found[i], dtVcopy(at, c);
  }
  if (pick) p.ref = pick, p.snap += best, dtVcopy(p.pos, at);
  else std::cerr << p.id << " is on an island of " << g.size[g.area[g.index(p.ref)]] << " polygons\n";
}

// A point in water (a dock given at the ship's height) moves to the nearest dry polygon of a large area nearby.
static void dry(const dtNavMeshQuery& q, const dtQueryFilter& f, const Graph& g, Point& p) {
  unsigned char a = 0;
  g.nav->getPolyArea(p.ref, &a);
  if (a != 9) return;
  const float ext[3] = {25, 20, 25};
  dtPolyRef found[2048];
  int n = 0;
  q.queryPolygons(p.pos, ext, &f, found, &n, 2048);
  float best = INFINITY, at[3], c[3];
  dtPolyRef pick = 0;
  for (int i = 0; i < n; i++) {
    g.nav->getPolyArea(found[i], &a);
    if (a == 9 || g.size[g.area[g.index(found[i])]] < ISLAND) continue;
    q.closestPointOnPoly(found[i], p.pos, c, nullptr);
    if (float d = dtVdist(p.pos, c); d < best) best = d, pick = found[i], dtVcopy(at, c);
  }
  if (pick) p.ref = pick, p.snap += best, dtVcopy(p.pos, at);
}

int main(int argc, char** argv) {
  if (argc != 3) return std::cerr << "usage: walk <mmaps dir> <map> < id,x,y,z and link,x,y,z,x,y,z,secs lines\n", 2;
  dtNavMesh* nav = load(argv[1], std::atoi(argv[2]));
  if (!nav) return std::cerr << "cannot load navmesh\n", 1;
  dtNavMeshQuery q;
  q.init(nav, 4096);
  Graph g(nav);
  g.components();
  dtQueryFilter f;
  f.setIncludeFlags(WALKABLE | 2);
  f.setAreaCost(9, SWIM);
  // Points stand on ground that can be both reached and left: steep ground only when nothing else is near.
  dtQueryFilter flat;
  flat.setIncludeFlags(WALKABLE);
  auto place = [&](Point& p, std::stringstream& ss) {
    std::string x, y, z;
    std::getline(ss, x, ','), std::getline(ss, y, ','), std::getline(ss, z, ',');
    p.pos[0] = std::stof(y), p.pos[1] = std::stof(z), p.pos[2] = std::stof(x);
    snap(q, flat, p);
    if (!p.ref) snap(q, f, p);
    if (p.ref) island(q, flat, g, p);
    if (p.ref) dry(q, flat, g, p);
  };
  std::vector<Point> pts;
  for (std::string line; std::getline(std::cin, line);) {
    std::stringstream ss(line);
    Point p;
    std::getline(ss, p.id, ',');
    if (p.id != "link") {
      place(p, ss);
      pts.push_back(p);
      continue;
    }
    Link l;
    std::string secs;
    place(l.end[0], ss), place(l.end[1], ss), std::getline(ss, secs, ',');
    l.secs = std::stof(secs);
    if (l.end[0].ref && l.end[1].ref) g.link(l);
    else std::cerr << "link landing off the mesh: " << line << "\n";
  }
  std::cerr << g.refs.size() << " polygons, " << pts.size() << " points, " << g.links.size() << " links\n";
  std::vector<double> cost;
  std::vector<int> from, via;
  std::vector<dtPolyRef> path;
  std::vector<float> straight(3 * 8192);
  std::vector<dtPolyRef> corners(8192);
  double walk, swim, secs;
  // One stretch on foot: string-pull the corridor (built backwards) and split it into running and swimming.
  auto stretch = [&](const float* from_, const float* to) {
    std::reverse(path.begin(), path.end());
    int n = 0;
    q.findStraightPath(from_, to, path.data(), (int)path.size(), straight.data(), nullptr, corners.data(), &n, 8192, DT_STRAIGHTPATH_AREA_CROSSINGS);
    for (int k = 1; k < n; k++) {
      unsigned char area = 0;
      nav->getPolyArea(corners[k - 1], &area);
      (area == 9 ? swim : walk) += dtVdist(&straight[(k - 1) * 3], &straight[k * 3]);
    }
    path.clear();
  };
  std::printf("a,b,straight,run,swim,ride,snapA,snapB\n");
  for (size_t i = 0; i < pts.size(); i++) {
    if (!pts[i].ref) continue;
    g.dijkstra(pts[i], cost, from, via);
    for (size_t j = 0; j < pts.size(); j++) {
      if (j == i) continue;
      const Point &a = pts[i], &b = pts[j];
      float line = std::hypot(a.pos[0] - b.pos[0], a.pos[2] - b.pos[2]);
      walk = -1, swim = 0, secs = 0;
      if (b.ref && std::isfinite(cost[g.index(b.ref)])) {
        walk = 0;
        const float* to = b.pos;
        for (int v = g.index(b.ref); v >= 0; v = from[v]) {
          path.push_back(g.refs[v]);
          if (via[v] < 0) continue;
          const Link& l = g.links[via[v] / 2];
          stretch(l.end[via[v] % 2].pos, to);
          secs += l.secs;
          to = l.end[1 - via[v] % 2].pos;
        }
        stretch(a.pos, to);
      }
      std::printf("%s,%s,%.0f,%.0f,%.0f,%.0f,%.1f,%.1f\n", a.id.c_str(), b.id.c_str(), line, walk, swim, secs, a.snap, b.snap);
    }
  }
}
