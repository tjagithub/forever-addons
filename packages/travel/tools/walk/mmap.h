// TrinityCore .mmap/.mmtile files into a Detour navmesh, for walk.cpp and mask.cpp.
#pragma once
#include <DetourAlloc.h>
#include <DetourNavMesh.h>
#include <cstdint>
#include <cstdio>
#include <filesystem>
#include <fstream>
#include <iostream>

namespace fs = std::filesystem;

struct MeshHeader { uint32_t magic, version; dtNavMeshParams params; uint32_t offmesh; };
struct TileHeader { uint32_t magic, dtVersion, mmapVersion, size; char liquids, pad[3]; };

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
