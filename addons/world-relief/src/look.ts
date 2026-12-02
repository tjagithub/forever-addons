import { cam } from "./camera";
import { LOD_PIECES } from "./lod-data";
import { minimapTexture, SUB } from "./terrain";

// Whole-tile cells take OpenMap's 4x4-tile pieces when it is installed: far fewer textures far out.
const LOD_PATH = "Interface\\AddOns\\OpenMap\\Media\\Textures\\Forever\\MapMiniLOD\\";
const PER = 4;
const lodOK = C_AddOns.DoesAddOnExist("OpenMap");
const lodPaths: Record<number, string> = {};

/** Largest cell in sub-units: up to a whole OpenMap piece far out, else one tile. */
export const MAX_CELL = lodOK ? SUB * PER : SUB;

/** Hill shading lit from the north-west: 1 on flat ground, darker on slopes facing away. */
export function shade(hz: number[], a: number, b: number, c: number, d: number, k: number): number {
  const dx = (hz[c] - hz[a] + hz[d] - hz[b]) / (2 * k);
  const dy = (hz[b] - hz[a] + hz[d] - hz[c]) / (2 * k);
  const lit = (0.485 * (dx + dy) + 0.728) / math.sqrt(dx * dx + dy * dy + 1);
  return math.floor(math.max(0.3, math.min(1, 0.9 + 1.4 * (lit - 0.728))) * 50) / 50;
}

/** The texture for a cell and its sub-rect: a native minimap tile, or a far-zoom piece for whole tiles. */
export function textureFor(gx: number, gy: number, k: number): LuaMultiReturn<[number | string | undefined, number, number, number]> {
  const col = math.floor(gx / SUB);
  const row = math.floor(gy / SUB);
  if (lodOK && k >= SUB) {
    // Cells bigger than a tile only exist with OpenMap; they are aligned to their size, so stay inside one piece.
    const pc = math.floor(col / PER);
    const pr = math.floor(row / PER);
    const key = (cam.cont * 64 + pc) * 64 + pr;
    if (LOD_PIECES[cam.cont]?.[pc * 64 + pr]) {
      const path = (lodPaths[key] ??= `${LOD_PATH}${cam.cont}_${PER}_${pc}_${pr}`);
      return $multi(path, (col - pc * PER) / PER, (row - pr * PER) / PER, k / (SUB * PER));
    }
  }
  return $multi(minimapTexture(cam.cont, col, row), (gx - col * SUB) / SUB, (gy - row * SUB) / SUB, k / SUB);
}
