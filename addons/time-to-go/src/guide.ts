import { clearWaypoint, setWaypoint, unitPosition, worldToMap } from "@forever/kit/map";
import type { Place } from "@forever/travel";
import type { Trip } from "./trip";

/** Yards from a flight master, dock or stop that count as being there. */
const NEAR = 40;
let trip: Trip | undefined;
let leg = 0;

export function pin(p: Place): void {
  const [zone, u, v] = worldToMap(p.cont, p.north, p.west);
  if (zone !== undefined) setWaypoint(zone, u, v);
}

function target(): Place | undefined {
  const s = trip?.stops[0];
  if (s === undefined || trip === undefined) return undefined;
  const h = s.legs[leg];
  return h === undefined ? s.place : trip.g.places[h.to];
}

/** Points the waypoint at the current target of the route. */
export function point(): void {
  const p = target();
  if (p !== undefined) pin(p);
}

/** Starts guiding along a new plan from its first leg; undefined stops guiding. */
export function follow(t: Trip | undefined): void {
  trip = t;
  leg = 0;
  if (t === undefined) clearWaypoint();
  else point();
}

/** On a flight: skip past it, so the waypoint shows where to go after landing. */
export function boarded(): void {
  const legs = trip?.stops[0]?.legs ?? [];
  for (let i = leg; i < legs.length; i++) {
    if (legs[i].kind === "fly") {
      leg = i + 1;
      return point();
    }
  }
}

/** Reaching a flight master or dock moves the waypoint on to the next leg. */
function arrived(): void {
  const legs = trip?.stops[0]?.legs;
  const p = target();
  if (legs === undefined || p === undefined || leg >= legs.length || UnitOnTaxi("player")) return;
  const [cont, north, west] = unitPosition("player");
  if (cont !== p.cont || north === undefined || west === undefined) return;
  if (math.sqrt((north - p.north) ** 2 + (west - p.west) ** 2) < NEAR) {
    leg++;
    point();
  }
}
C_Timer.NewTicker(1, arrived);
