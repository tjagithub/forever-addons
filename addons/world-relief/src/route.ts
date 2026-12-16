import { CLIMB_LINKS } from "./climb-data";
import { db } from "./config";
import { corpse } from "./corpse";
import { Change, player } from "./player";
import { climbsSteep } from "./steep";
import { heightAt, vertexGround, YARDS_PER_SUB } from "./terrain";
import { waypoint } from "./waypoint";

// A* over the height grid, spread over frames. Steps are k sub-units (k grows with distance); every sub-unit
// along a step is checked, so a cliff between two nodes still blocks it.
// A search gives up after AREA times the squared node distance, within MIN_NODES..MAX_NODES, so a target it
// can't reach nearby fails in well under a second instead of flooding the whole region.
const BUDGET_MS = 3;
const MIN_NODES = 12000;
const MAX_NODES = 80000;
const AREA = 3;
const NODES_ACROSS = 160;
// Which steps are walkable comes from the navmesh (climb-data); slope only adds cost, up to a 45° climb. A drop of
// more than MAX_DROP yards in one 17-yard step is a fall that hurts.
const MAX_CLIMB = 1;
const MAX_DROP = 25;
const SLOPE_COST = 1.5;
const SWIM = 2;
const HARM = 20;
const SWIM_DEPTH = 1.5;
const GREED = 1.15;
// When no walkable path exists, a second search may take too-steep steps at FORCE times the cost (more the steeper
// they look), so it finds the way with the fewest and gentlest climbs; the map draws those in red.
const FORCE = 30;
const STRAY = 4;
const SPAN = 8192;
const HALF = 4096;
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
const CORNERS = [[0, 0], [1, 0], [0, 1], [1, 1]];

export const enum Route {
  None,
  Searching,
  Found,
  Partial,
  Steep,
}

/** The path the map draws: dense points one sub-unit apart, with their heights, from the player to the target. */
export const route = { state: Route.None, cont: 0, xs: [] as number[], ys: [] as number[], zs: [] as number[], steep: [] as boolean[], deck: [] as boolean[], from: 0, yards: 0, tx: 0, ty: 0 };

let k = 1, ox = 0, oy = 0, gi = 0, gj = 0, size = 0, expanded = 0, limit = 0, best = 0, bestH = 0, cont = 0;
let heapN: number[] = [], heapF: number[] = [];
let g: Record<number, number> = {}, from: Record<number, number> = {}, closed: Record<number, boolean> = {};
let ground: Record<number, number> = {}, kind: Record<number, number> = {};
let wetDrawn: boolean | undefined;
let forcing = false;
// A start or goal with every step blocked sits off the mesh (a pinned corner, a doorway), so its steps stay open.
let freeStart = false, freeGoal = false;
let retry = 0;
// Bridge links (offsets into CLIMB_LINKS) by the search nodes round their start, and the link each node was reached by.
let links: number[] = [];
let linkAt: Record<number, number[]> = {};
let via: Record<number, number | undefined> = {};

function push(n: number, f: number): void {
  size++;
  let i = size;
  while (i > 1) {
    const p = math.floor(i / 2);
    if (heapF[p] <= f) break;
    heapN[i] = heapN[p];
    heapF[i] = heapF[p];
    i = p;
  }
  heapN[i] = n;
  heapF[i] = f;
}

function pop(): number {
  const top = heapN[1];
  const n = heapN[size];
  const f = heapF[size];
  size--;
  let i = 1;
  for (;;) {
    let c = i * 2;
    if (c > size) break;
    if (c < size && heapF[c + 1] < heapF[c]) c++;
    if (heapF[c] >= f) break;
    heapN[i] = heapN[c];
    heapF[i] = heapF[c];
    i = c;
  }
  heapN[i] = n;
  heapF[i] = f;
  return top;
}

/** Ground at a vertex, cached for the search; kind is 0 dry, 1 swimming, 2 harmful, -1 off the map. */
function probe(x: number, y: number): LuaMultiReturn<[number, number]> {
  const key = x * SPAN + y;
  let h = ground[key];
  if (h === undefined) {
    const [gh, level, liquid] = vertexGround(cont, x, y);
    h = gh ?? 0;
    ground[key] = h;
    kind[key] = gh === undefined ? -1 : (liquid === 2 || liquid === 3) && level > h ? 2 : level - h > SWIM_DEPTH ? 1 : 0;
  }
  return $multi(h, kind[key]);
}

/** True when the navmesh blocks the unit step from vertex (x, y). */
function blocked(x: number, y: number, dx: number, dy: number): boolean {
  if (freeStart && x === ox && y === oy) return false;
  if (freeGoal && x + dx === ox + gi * k && y + dy === oy + gj * k) return false;
  return climbsSteep(cont, x, y, dx, dy);
}

function shut(x: number, y: number): boolean {
  for (const dx of $range(-1, 1)) for (const dy of $range(-1, 1)) if ((dx !== 0 || dy !== 0) && !climbsSteep(cont, x, y, dx, dy)) return false;
  return true;
}

/** Cost of k unit moves in direction (dx, dy) from vertex (x, y); undefined when blocked. */
function stepCost(x: number, y: number, dx: number, dy: number): number | undefined {
  const len = dx !== 0 && dy !== 0 ? math.sqrt(2) : 1;
  let [ha, ka] = probe(x, y);
  let cost = 0;
  for (let s = 1; s <= k; s++) {
    const [hb, kb] = probe(x + dx * s, y + dy * s);
    if (kb < 0) return undefined;
    if (ka === 2 || kb === 2) cost += len * HARM;
    else if (ka === 1 || kb === 1) cost += len * SWIM;
    else {
      const rise = (hb - ha) / (len * YARDS_PER_SUB);
      if (ha - hb > MAX_DROP) return undefined;
      if (blocked(x + dx * (s - 1), y + dy * (s - 1), dx, dy)) {
        if (!forcing) return undefined;
        cost += len * FORCE * (1 + math.max(0, rise));
      }
      cost += len * (1 + SLOPE_COST * math.min(rise * rise, MAX_CLIMB * MAX_CLIMB));
    }
    ha = hb;
    ka = kb;
  }
  return cost;
}

/** Cost of unit steps, diagonal then straight, from vertex (x, y) to (tx, ty); undefined when one is blocked. */
function walk(x: number, y: number, tx: number, ty: number): number | undefined {
  let cost = 0;
  while (x !== tx || y !== ty) {
    const dx = tx > x ? 1 : tx < x ? -1 : 0;
    const dy = ty > y ? 1 : ty < y ? -1 : 0;
    if (blocked(x, y, dx, dy)) return undefined;
    cost += dx !== 0 && dy !== 0 ? 1.4142 : 1;
    x += dx;
    y += dy;
  }
  return cost;
}

/** Relaxes the nodes round the far ends of the bridge links that start near node n at vertex (x, y). */
function crossLinks(n: number, x: number, y: number): void {
  const near = linkAt[n];
  if (near === undefined) return;
  for (const l of near) {
    const into = walk(x, y, links[l], links[l + 1]);
    if (into === undefined) continue;
    const [bx, by] = [links[l + 2], links[l + 3]];
    const span = into + math.sqrt((bx - links[l]) ** 2 + (by - links[l + 1]) ** 2);
    const bi = math.floor((bx - ox) / k);
    const bj = math.floor((by - oy) / k);
    for (const [di, dj] of CORNERS) {
      const m = (bj + dj + HALF) * SPAN + bi + di + HALF;
      if (closed[m]) continue;
      const out = walk(bx, by, ox + (bi + di) * k, oy + (bj + dj) * k);
      if (out === undefined) continue;
      const cost = g[n] + span + out;
      if (cost < (g[m] ?? math.huge)) {
        g[m] = cost;
        from[m] = n;
        via[m] = l;
        push(m, cost + guess(bi + di, bj + dj) * GREED);
      }
    }
  }
}

function guess(i: number, j: number): number {
  const a = math.abs(i - gi);
  const b = math.abs(j - gj);
  return (math.max(a, b) + 0.4142 * math.min(a, b)) * k;
}

/** True when one of the k unit moves from vertex (x, y) by (dx, dy) on dry ground climbs too steeply. */
function hard(x: number, y: number, dx: number, dy: number): boolean {
  const len = dx !== 0 && dy !== 0 ? math.sqrt(2) : 1;
  for (let s = 1; s <= k; s++) {
    const [ha, ka] = probe(x + dx * (s - 1), y + dy * (s - 1));
    const [hb, kb] = probe(x + dx * s, y + dy * s);
    if (ka !== 0 || kb !== 0) continue;
    if (blocked(x + dx * (s - 1), y + dy * (s - 1), dx, dy)) return true;
  }
  return false;
}

/** Begins a search; keep leaves the old path drawn until the new one is found; force allows too-steep steps. */
function start(tx: number, ty: number, keep: boolean, force = false): void {
  forcing = force;
  if (!keep) {
    route.xs = [];
    route.ys = [];
    route.steep = [];
    route.deck = [];
  }
  cont = player.cont;
  const d = math.sqrt((tx - player.x) ** 2 + (ty - player.y) ** 2);
  k = 1;
  while (d / k > NODES_ACROSS) k *= 2;
  limit = math.min(MAX_NODES, math.max(MIN_NODES, AREA * (d / k) ** 2));
  ox = math.floor(player.x + 0.5);
  oy = math.floor(player.y + 0.5);
  gi = math.floor((tx - ox) / k + 0.5);
  gj = math.floor((ty - oy) / k + 0.5);
  freeStart = shut(ox, oy);
  freeGoal = shut(ox + gi * k, oy + gj * k);
  heapN = [];
  heapF = [];
  size = 0;
  g = {};
  from = {};
  closed = {};
  ground = {};
  kind = {};
  expanded = 0;
  links = CLIMB_LINKS[cont] ?? [];
  linkAt = {};
  via = {};
  for (let l = 0; l < links.length; l += 4) {
    const i = math.floor((links[l] - ox) / k);
    const j = math.floor((links[l + 1] - oy) / k);
    if (math.abs(i) >= HALF - 1 || math.abs(j) >= HALF - 1) continue;
    for (const [di, dj] of CORNERS) {
      const n = (j + dj + HALF) * SPAN + i + di + HALF;
      (linkAt[n] ??= []).push(l);
    }
  }
  const id = HALF * SPAN + HALF;
  g[id] = 0;
  best = id;
  bestH = guess(0, 0);
  push(id, bestH * GREED);
  route.state = Route.Searching;
  route.cont = cont;
  route.tx = tx;
  route.ty = ty;
}

/** Turns the chain of nodes ending at n into dense points, smooths the stair steps and measures it. */
function finish(n: number, whole: boolean): void {
  const nodes: number[] = [];
  for (let c: number | undefined = n; c !== undefined; c = from[c]) nodes.push(c);
  const xs: number[] = [player.x];
  const ys: number[] = [player.y];
  const steep: boolean[] = [false];
  const deck: boolean[] = [false];
  let climbs = false;
  // Points one sub-unit apart on to (x, y); over a deck, all but the far end.
  const to = (x: number, y: number, climb: boolean, over: boolean) => {
    const px = xs[xs.length - 1];
    const py = ys[ys.length - 1];
    const steps = math.max(1, math.ceil(math.max(math.abs(x - px), math.abs(y - py))));
    for (let s = 1; s <= steps; s++) {
      xs.push(px + ((x - px) * s) / steps);
      ys.push(py + ((y - py) * s) / steps);
      steep.push(climb);
      deck.push(over && s < steps);
    }
  };
  for (let i = nodes.length - 1; i >= 0; i--) {
    const x = ox + ((nodes[i] % SPAN) - HALF) * k;
    const y = oy + (math.floor(nodes[i] / SPAN) - HALF) * k;
    const l = via[nodes[i]];
    if (l !== undefined) {
      to(links[l], links[l + 1], false, false);
      to(links[l + 2], links[l + 3], false, true);
      to(x, y, false, false);
      continue;
    }
    const px = xs[xs.length - 1];
    const py = ys[ys.length - 1];
    const climb = i < nodes.length - 1 && hard(px, py, (x - px) / k, (y - py) / k);
    if (climb) climbs = true;
    to(x, y, climb, false);
  }
  if (whole) {
    xs.push(route.tx);
    ys.push(route.ty);
    steep.push(false);
    deck.push(false);
  }
  for (let pass = 0; pass < 4; pass++) {
    for (let i = 2; i < xs.length - 2; i++) {
      xs[i] = (xs[i - 2] + xs[i - 1] + xs[i] + xs[i + 1] + xs[i + 2]) / 5;
      ys[i] = (ys[i - 2] + ys[i - 1] + ys[i] + ys[i + 1] + ys[i + 2]) / 5;
    }
  }
  let yards = 0;
  for (let i = 1; i < xs.length; i++) yards += math.sqrt((xs[i] - xs[i - 1]) ** 2 + (ys[i] - ys[i - 1]) ** 2);
  route.xs = xs;
  route.ys = ys;
  route.steep = steep;
  route.deck = deck;
  route.zs = [];
  route.yards = yards * YARDS_PER_SUB;
  route.from = 0;
  route.state = !whole ? Route.Partial : climbs ? Route.Steep : Route.Found;
  wetDrawn = undefined;
  ground = {};
  kind = {};
}

/** Runs the search until the frame's time budget is spent; true once it ends. */
function search(): boolean {
  const t0 = debugprofilestop();
  while (size > 0) {
    const n = pop();
    if (closed[n]) continue;
    closed[n] = true;
    const i = (n % SPAN) - HALF;
    const j = math.floor(n / SPAN) - HALF;
    if (i === gi && j === gj) {
      finish(n, true);
      return true;
    }
    const h = guess(i, j);
    if (h < bestH) {
      bestH = h;
      best = n;
    }
    expanded++;
    if (expanded > limit) break;
    const x = ox + i * k;
    const y = oy + j * k;
    for (const [dx, dy] of DIRS) {
      const m = n + dy * SPAN + dx;
      if (closed[m]) continue;
      const c = stepCost(x, y, dx, dy);
      if (c === undefined) continue;
      const cost = g[n] + c;
      if (cost < (g[m] ?? math.huge)) {
        g[m] = cost;
        from[m] = n;
        via[m] = undefined;
        push(m, cost + guess(i + dx, j + dy) * GREED);
      }
    }
    crossLinks(n, x, y);
    if (expanded % 64 === 0 && debugprofilestop() - t0 > BUDGET_MS) return false;
  }
  if (!forcing) {
    start(route.tx, route.ty, true, true);
    return false;
  }
  finish(best, false);
  return true;
}

function clear(): boolean {
  if (route.state === Route.None) return false;
  route.state = Route.None;
  route.xs = [];
  route.ys = [];
  route.steep = [];
  route.deck = [];
  return true;
}

/** The ghost's corpse, else the waypoint, when it is on the player's continent. */
function target(): LuaMultiReturn<[boolean, number, number]> {
  if (corpse.known && corpse.cont === player.cont) return $multi(true, corpse.x, corpse.y);
  if (waypoint.known && waypoint.cont === player.cont) return $multi(true, waypoint.x, waypoint.y);
  return $multi(false, 0, 0);
}

/** Starts, continues or follows the path; says what the map needs redrawn. */
export function routeTick(elapsed: number): Change {
  retry -= elapsed;
  if (!db.data.route || !player.known) return clear() ? Change.Mesh : Change.None;
  const [has, tx, ty] = target();
  if (!has) return clear() ? Change.Mesh : Change.None;
  const moved = route.state === Route.None || route.cont !== player.cont || math.abs(tx - route.tx) + math.abs(ty - route.ty) > 0.5;
  if (moved) {
    start(tx, ty, false);
    return Change.None;
  }
  if (route.state === Route.Searching) return search() ? Change.Mesh : Change.None;
  // Follow: the drawn path starts at the point nearest the player, and a long way off it starts a new search.
  const xs = route.xs;
  const ys = route.ys;
  let at = route.from;
  let d = (xs[at] - player.x) ** 2 + (ys[at] - player.y) ** 2;
  for (let i = math.max(0, at - 20); i < math.min(xs.length, at + 300); i++) {
    const e = (xs[i] - player.x) ** 2 + (ys[i] - player.y) ** 2;
    if (e < d) {
      d = e;
      at = i;
    }
  }
  if (d > STRAY * STRAY && retry <= 0) {
    retry = 2;
    start(tx, ty, true);
    return Change.None;
  }
  if (at === route.from) return Change.None;
  route.from = at;
  return Change.Markers;
}

/** Heights of the path points, read again when the water setting changes; a deck runs straight between its ends. */
export function routeHeights(): number[] {
  if (wetDrawn !== db.data.water) {
    wetDrawn = db.data.water;
    const zs = route.zs;
    for (let i = 0; i < route.xs.length; i++) zs[i] = route.deck[i] ? 0 : heightAt(route.cont, route.xs[i], route.ys[i]) ?? 0;
    for (let i = 1; i < route.xs.length - 1; i++) {
      if (!route.deck[i] || route.deck[i - 1]) continue;
      let e = i;
      while (route.deck[e + 1]) e++;
      for (let s = i; s <= e; s++) zs[s] = zs[i - 1] + ((zs[e + 1] - zs[i - 1]) * (s - i + 1)) / (e - i + 2);
    }
  }
  return route.zs;
}

/** "walk 1040 yd" for the info line; empty with no path. */
export function routeNote(): string {
  if (route.state === Route.Searching) return "  |cff999999finding a path…|r";
  const left = route.yards * (1 - route.from / math.max(1, route.xs.length));
  if (route.state === Route.Found) return `  |cffffd100walk ${math.floor(left + 0.5)} yd|r`;
  if (route.state === Route.Steep) return `  |cffff5f3fsteep climb|r |cffffd100walk ${math.floor(left + 0.5)} yd|r`;
  if (route.state === Route.Partial) return "  |cffff7f3fno path found|r";
  return "";
}
