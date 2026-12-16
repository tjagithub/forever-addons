// Blocked steps between WorldRelief's 16.7-yard grid points from a TrinityCore navmesh, and links across bridges. Usage:
// mask <mmaps dir> <map> [north,west bridges csv] < gx,gy,z lines; prints gx,gy,mask per blocked point, L,ax,ay,bx,by per link.
#include <DetourCommon.h>
#include <DetourNavMeshQuery.h>
#include <array>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <fstream>
#include <iostream>
#include <queue>
#include <set>
#include <string>
#include <algorithm>
#include <unordered_map>
#include <vector>
#include "mmap.h"

constexpr float TILE = 1600.0f / 3, PER_TILE = 32;
// A step is open when a path between its ends is at most this much longer than the straight line, so it may bend
// round a tree or a fence post but not leave through a gap elsewhere.
constexpr float BEND = 1.5f, SLACK = 3;
// Bit i is a step to DIRS[i], clockwise from north (bit 0); y runs south, as in WorldRelief's tools/climb.ts.
constexpr int DIRS[8][2] = {{0, -1}, {1, -1}, {1, 0}, {1, 1}, {0, 1}, {-1, 1}, {-1, 0}, {-1, -1}};
constexpr uint16_t GROUND = 1, STEEP = 2, WATER = 4;
constexpr int MAX_POLYS = 256;
// The navmesh keeps ground up to about 55° and small ledges, which take jumps to climb. A step closes when its path rises
// faster than MAX_GRADE over CLIMB_RUN yards (a ledge) or MAX_LONG_GRADE over LONG_RUN yards (a sustained climb).
constexpr float MAX_GRADE = 1.19f, CLIMB_RUN = 2, MAX_LONG_GRADE = 0.84f, LONG_RUN = 6, STEP = 0.5f;
// A bridge's ends, a few points apart, are linked when the navmesh walks between them and the grid's way round is
// over DETOUR times longer: the grid holds one height per point, so it sees the gap under the deck, not the deck.
constexpr float REACH = 3.5f, DETOUR = 1.5f;
constexpr int SPAN_MIN = 2, SPAN_MAX = 4, WINDOW = 8;

struct Node { float pos[3]; dtPolyRef ref = 0; };

static int64_t key(int gx, int gy) { return (int64_t)gx * 65536 + gy; }

int main(int argc, char** argv) {
  if (argc < 3 || argc > 4) return std::cerr << "usage: mask <mmaps dir> <map> [bridges csv] < gx,gy,z lines\n", 2;
  dtNavMesh* nav = load(argv[1], std::atoi(argv[2]));
  if (!nav) return std::cerr << "cannot load navmesh\n", 1;
  dtNavMeshQuery q;
  q.init(nav, 2048);
  dtQueryFilter flat, any;
  flat.setIncludeFlags(GROUND | WATER);
  any.setIncludeFlags(GROUND | STEEP | WATER);
  std::unordered_map<int64_t, Node> nodes;
  std::vector<std::pair<int, int>> order;
  for (std::string line; std::getline(std::cin, line);) {
    int gx, gy;
    float z;
    if (std::sscanf(line.c_str(), "%d,%d,%f", &gx, &gy, &z) != 3) continue;
    Node n;
    const float at[3] = {(32 - gx / PER_TILE) * TILE, z, (32 - gy / PER_TILE) * TILE};
    // The nearest level ground in the point's cell, where a player would stand.
    const float near[3] = {4, 8, 4}, wide[3] = {8, 15, 8};
    q.findNearestPoly(at, near, &flat, &n.ref, n.pos);
    if (!n.ref) q.findNearestPoly(at, wide, &flat, &n.ref, n.pos);
    if (!n.ref) q.findNearestPoly(at, near, &any, &n.ref, n.pos);
    nodes[key(gx, gy)] = n;
    order.emplace_back(gx, gy);
  }
  dtPolyRef path[MAX_POLYS];
  float corners[3 * (MAX_POLYS + 2)];
  // Heights every STEP yards along the corners, from the detail mesh, which keeps the ledges the polygons smooth over.
  std::vector<float> zs;
  auto gentle = [&](const dtPolyRef* polys, int n, int m, const dtQueryFilter& f) {
    zs.clear();
    int at = 0;
    for (int k = 1; k < m; k++) {
      const float *p = &corners[(k - 1) * 3], *r = &corners[k * 3];
      const int steps = std::max(1, (int)std::ceil(dtVdist2D(p, r) / STEP));
      for (int s = k == 1 ? 0 : 1; s <= steps; s++) {
        float pt[3];
        dtVlerp(pt, p, r, (float)s / steps);
        float h = pt[1];
        for (int t = 0; t < n; t++)
          if (dtStatusSucceed(q.getPolyHeight(polys[(at + t) % n], pt, &h))) { at = (at + t) % n; break; }
        zs.push_back(h);
      }
    }
    if (&f == &any) return true;
    const size_t w = std::lround(CLIMB_RUN / STEP), lw = std::lround(LONG_RUN / STEP), last = zs.size() - 1;
    for (size_t i = 0; i < last; i++)
      if (zs[std::min(last, i + w)] - zs[i] > MAX_GRADE * CLIMB_RUN || zs[std::min(last, i + lw)] - zs[i] > MAX_LONG_GRADE * LONG_RUN) return false;
    return true;
  };
  auto open = [&](const Node& a, const Node& b, const dtQueryFilter& f) {
    int n = 0, m = 0;
    q.findPath(a.ref, b.ref, a.pos, b.pos, &f, path, &n, MAX_POLYS);
    if (n == 0 || path[n - 1] != b.ref) return false;
    q.findStraightPath(a.pos, b.pos, path, n, corners, nullptr, nullptr, &m, MAX_POLYS + 2);
    float len = 0;
    for (int k = 1; k < m; k++) len += dtVdist2D(&corners[(k - 1) * 3], &corners[k * 3]);
    if (m < 2 || len > dtVdist2D(a.pos, b.pos) * BEND + SLACK) return false;
    return gentle(path, n, m, f);
  };
  // Steep ground can be slid down but not climbed.
  auto joined = [&](const Node& a, const Node& b) { return open(a, b, flat) || (b.pos[1] < a.pos[1] - 1 && open(a, b, any)); };
  std::unordered_map<int64_t, int> masks;
  int blocked = 0, solid = 0;
  for (auto [gx, gy] : order) {
    const Node& a = nodes[key(gx, gy)];
    int mask = 0;
    if (!a.ref) mask = 255, solid++;
    else
      for (int i = 0; i < 8; i++) {
        auto it = nodes.find(key(gx + DIRS[i][0], gy + DIRS[i][1]));
        if (it != nodes.end() && !(it->second.ref && joined(a, it->second))) mask |= 1 << i;
      }
    if (mask) std::printf("%d,%d,%d\n", gx, gy, mask), masks[key(gx, gy)] = mask, blocked++;
  }
  std::cerr << order.size() << " points, " << blocked << " with a blocked step, " << solid << " off the mesh\n";
  if (argc < 4) return 0;
  std::set<std::array<int, 4>> links;
  std::unordered_map<int64_t, std::vector<std::pair<int64_t, float>>> linked;
  // Grid distance from a to b over open steps and the links so far, within WINDOW points of a.
  auto around = [&](int ax, int ay, int bx, int by) {
    using Item = std::pair<float, int64_t>;
    std::priority_queue<Item, std::vector<Item>, std::greater<Item>> heap;
    std::unordered_map<int64_t, float> dist{{key(ax, ay), 0.0f}};
    heap.push({0, key(ax, ay)});
    while (!heap.empty()) {
      auto [d, k] = heap.top();
      heap.pop();
      if (d > dist[k]) continue;
      const int x = (int)(k / 65536), y = (int)(k % 65536);
      if (x == bx && y == by) return d;
      const auto m = masks.find(k);
      for (int i = 0; i < 8; i++) {
        const int nx = x + DIRS[i][0], ny = y + DIRS[i][1];
        if ((m != masks.end() && (m->second >> i & 1)) || std::abs(nx - ax) > WINDOW || std::abs(ny - ay) > WINDOW || !nodes.count(key(nx, ny))) continue;
        const float nd = d + (i % 2 ? 1.4142f : 1.0f);
        auto [it, fresh] = dist.try_emplace(key(nx, ny), nd);
        if (!fresh && it->second <= nd) continue;
        it->second = nd;
        heap.push({nd, key(nx, ny)});
      }
      if (auto l = linked.find(k); l != linked.end())
        for (auto [to, len] : l->second)
          if (auto [it, fresh] = dist.try_emplace(to, d + len); fresh || it->second > d + len) it->second = d + len, heap.push({d + len, to});
    }
    return INFINITY;
  };
  std::ifstream in(argv[3]);
  for (std::string line; std::getline(in, line);) {
    float north, west;
    if (std::sscanf(line.c_str(), "%f,%f", &north, &west) != 2) continue;
    const float cx = (32 - west / TILE) * PER_TILE, cy = (32 - north / TILE) * PER_TILE;
    std::vector<std::pair<int, int>> ends;
    for (int x = (int)std::floor(cx - REACH); x <= (int)std::ceil(cx + REACH); x++)
      for (int y = (int)std::floor(cy - REACH); y <= (int)std::ceil(cy + REACH); y++) {
        auto it = nodes.find(key(x, y));
        if (std::hypot(x - cx, y - cy) <= REACH && it != nodes.end() && it->second.ref) ends.emplace_back(x, y);
      }
    // Shortest first, so a pair the links so far already serve is left out.
    std::vector<std::array<int, 4>> pairs;
    for (auto [ax, ay] : ends)
      for (auto [bx, by] : ends)
        if (const int span = std::max(std::abs(bx - ax), std::abs(by - ay)); span >= SPAN_MIN && span <= SPAN_MAX) pairs.push_back({ax, ay, bx, by});
    std::sort(pairs.begin(), pairs.end(), [](const auto& p, const auto& r) { return std::hypot(p[2] - p[0], p[3] - p[1]) < std::hypot(r[2] - r[0], r[3] - r[1]); });
    for (const auto& [ax, ay, bx, by] : pairs) {
      const float len = std::hypot(bx - ax, by - ay);
      if (links.count({ax, ay, bx, by}) || around(ax, ay, bx, by) <= len * DETOUR || !open(nodes[key(ax, ay)], nodes[key(bx, by)], flat)) continue;
      links.insert({ax, ay, bx, by});
      linked[key(ax, ay)].push_back({key(bx, by), len});
    }
  }
  for (const auto& l : links) std::printf("L,%d,%d,%d,%d\n", l[0], l[1], l[2], l[3]);
  std::cerr << links.size() << " bridge links\n";
}
