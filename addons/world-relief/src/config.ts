import { store } from "@forever/kit/store";

export const DEFAULTS = {
  exag: 3,
  sea: true,
  water: true,
  pitch: 0.9,
  yaw: 0,
  zoom: 192,
  detail: 4000,
  alpha: 1,
  rotate: false,
  quests: true,
  dungeons: true,
  ports: true,
  sailings: {} as Record<number, { phase: number; at: number; period: number }>,
  route: true,
  trees: true,
  buildings: true,
  trunk: 30,
  treeMin: 35,
  reach: 24,
  objects: 1000,
  redraws: 25,
  cutaway: true,
  shown: false,
  locked: false,
  point: "CENTER",
  rel: "CENTER",
  x: 0,
  y: 0,
  width: 960,
  height: 640,
};

export const db = store("WorldReliefDB", DEFAULTS);

/** Ranges shared by the options sliders and the slash commands. */
export const LIMITS = { exag: [0.5, 8], detail: [1000, 16000], alpha: [0.1, 1], trunk: [0, 200], treeMin: [30, 120], reach: [8, 32], objects: [0, 2000], redraws: [5, 30], width: [200, 2400], height: [150, 1600] };

export function clamp(key: keyof typeof LIMITS, v: number): number {
  const [lo, hi] = LIMITS[key];
  return math.max(lo, math.min(hi, v));
}

/** Map background, also the colour distant terrain fades into. */
export const BG = [0.1, 0.18, 0.27];
