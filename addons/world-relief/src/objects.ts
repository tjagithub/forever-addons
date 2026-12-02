import { beginBuildings, buildingsIn, endBuildings } from "./buildings";
import { BUILDINGS } from "./buildings-data";
import { cam, lens, project, shown, zScale } from "./camera";
import { db } from "./config";
import { view } from "./render";
import { heightAt, SUB } from "./terrain";
import { beginTrees, endTrees, rings, treesIn } from "./trees";
import { TREES } from "./trees-data";

const NEAR = 0.5;

/** Trees and buildings, tile by tile from the camera outwards, sharing one budget so the nearest always draw; the number drawn. */
export function drawObjects(width: number, height: number): number {
  const [midX, midY, half] = view();
  const [f] = lens();
  beginTrees();
  beginBuildings(midX - half, midX + half, midY - half, midY + half);
  const c0 = math.max(0, math.floor((midX - half) / SUB));
  const c1 = math.min(63, math.floor((midX + half) / SUB));
  const r0 = math.max(0, math.floor((midY - half) / SUB));
  const r1 = math.min(63, math.floor((midY + half) / SUB));
  const cc = math.floor(cam.x / SUB);
  const cr = math.floor(cam.y / SUB);
  const trees = db.data.trees ? TREES[cam.cont] : undefined;
  const boxes = db.data.buildings ? BUILDINGS[cam.cont] : undefined;
  let room = db.data.objects;
  for (const [dc, dr] of rings()) {
    if (room <= 0) break;
    const col = cc + dc;
    const row = cr + dr;
    if (col < c0 || col > c1 || row < r0 || row > r1) continue;
    const key = col * 64 + row;
    const hasTrees = trees?.[key] !== undefined;
    const hasBoxes = boxes?.[key] !== undefined;
    if (!hasTrees && !hasBoxes) continue;
    // Pixels per sub-unit at the tile's nearest point; a tile off screen, or whose biggest object is too small, is skipped whole.
    const x = (col + 0.5) * SUB;
    const y = (row + 0.5) * SUB;
    const [sx, sy, d] = project(x, y, shown(heightAt(cam.cont, x, y) ?? 0) * zScale());
    let px = math.huge;
    if (d - SUB > NEAR) {
      px = f / (d - SUB);
      const reach = SUB * px;
      if (sx < -reach || sx > width + reach || sy < -reach || sy > height + reach) continue;
    }
    if (hasBoxes) room -= buildingsIn(col, row, width, height, room, px);
    if (hasTrees) room -= treesIn(col, row, width, height, room, px);
  }
  endTrees();
  endBuildings();
  return db.data.objects - room;
}
