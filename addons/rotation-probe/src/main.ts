import { events } from "@forever/kit/events";
import { slash } from "@forever/kit/slash";
import { store } from "@forever/kit/store";

// Dev probe v2: per-call secrecy of feral combat data, each call isolated so one error cannot hide the rest.
type Row = Record<string, unknown>;
const db = store("RotationProbeDB", { samples: [] as Row[], casts: [] as string[], auraEvents: [] as string[] });

const FERAL = [5221, 1822, 1079, 22568, 5217, 106830, 106785, 106951, 285381, 202028, 274837, 8921, 155625, 102543, 391528, 22570, 106839, 8936, 768];
const BUFFS = [16870, 135700, 69369, 145152, 5217, 106951, 102543, 391882, 391974];
const DEBUFFS = ["Rake", "Rip", "Thrash", "Moonfire", "Adaptive Swarm"];

const show = (v: unknown): string => (v === undefined ? "nil" : issecretvalue(v) ? "SECRET" : tostring(v));
function attempt(this: void, fn: (this: void) => string): string {
  const [ok, v] = pcall(fn);
  return ok ? (v as string) : "ERR " + tostring(v).split("\n")[0];
}

const barSpells = new LuaSet<number>();
function scanBars(): void {
  for (let slot = 1; slot <= 180; slot++) {
    const [kind, id] = [GetActionInfo(slot)] as unknown[];
    if (kind === "spell" && typeof id === "number") barSpells.add(id);
  }
}

function auraText(a: any): string {
  if (a === undefined) return "none";
  if (issecretvalue(a)) return "SECRET table";
  return string.format("id=%s stacks=%s exp=%s", show(a.spellId), show(a.applications), show(a.expirationTime));
}

function spellRow(id: number): string {
  const parts = [
    tostring(C_Spell.GetSpellName(id)),
    "known=" + attempt(() => tostring(C_SpellBook.IsSpellKnown(id))),
    "cdFlag=" + attempt(() => tostring(C_Secrets.ShouldSpellCooldownBeSecret(id))),
    "cd=" + attempt(() => {
      const cd = C_Spell.GetSpellCooldown(id);
      return cd === undefined || issecretvalue(cd) ? show(cd) : show(cd.startTime) + "+" + show(cd.duration);
    }),
    "charges=" + attempt(() => {
      const c = C_Spell.GetSpellCharges(id);
      return c === undefined || issecretvalue(c) ? show(c) : show(c.currentCharges);
    }),
    "usable=" + attempt(() => {
      const [u, noMana] = C_Spell.IsSpellUsable(id);
      return show(u) + "/" + show(noMana);
    }),
    "range=" + attempt(() => show(C_Spell.IsSpellInRange(id, "target"))),
    "auraFlag=" + attempt(() => tostring(C_Secrets.ShouldSpellAuraBeSecret(id))),
    "castFlag=" + attempt(() => tostring(C_Secrets.ShouldUnitSpellCastBeSecret("player", id))),
  ];
  return id + " " + parts.join(" ");
}

function sample(why: string): Row {
  const spells: string[] = [];
  const ids = new LuaSet<number>();
  for (const id of FERAL) ids.add(id);
  for (const id of barSpells) ids.add(id);
  for (const id of ids) spells.push(attempt(() => spellRow(id)));

  const buffs: string[] = [];
  for (const id of BUFFS) buffs.push(id + " " + attempt(() => auraText(C_UnitAuras.GetPlayerAuraBySpellID(id))));
  const debuffs: string[] = [];
  for (const name of DEBUFFS) {
    debuffs.push(name + " " + attempt(() => auraText(C_UnitAuras.GetAuraDataBySpellName("target", name, "HARMFUL|PLAYER"))));
  }

  return {
    when: date("%H:%M:%S"),
    why,
    combat: InCombatLockdown(),
    flags: attempt(() =>
      string.format("any=%s auras=%s cooldowns=%s stats=%s", tostring(C_Secrets.HasSecretRestrictions()), tostring(C_Secrets.ShouldAurasBeSecret()), tostring(C_Secrets.ShouldCooldownsBeSecret()), tostring(C_Secrets.ShouldUnitStatsBeSecret())),
    ),
    form: attempt(() => show(GetShapeshiftFormID())),
    energy: attempt(() => show(UnitPower("player", Enum.PowerType.Energy)) + "/" + show(UnitPowerMax("player", Enum.PowerType.Energy))),
    combo: attempt(() => show(UnitPower("player", Enum.PowerType.ComboPoints)) + "/" + show(UnitPowerMax("player", Enum.PowerType.ComboPoints))),
    targetHealth: attempt(() => show(UnitHealth("target")) + "/" + show(UnitHealthMax("target")) + " pct=" + show(UnitHealthPercent("target"))),
    instanceIDs: attempt(() => show(C_UnitAuras.GetUnitAuraInstanceIDs("target", "HARMFUL|PLAYER").length)),
    gcd: attempt(() => {
      const cd = C_Spell.GetSpellCooldown(61304);
      return cd === undefined || issecretvalue(cd) ? show(cd) : show(cd.duration);
    }),
    buffs,
    debuffs,
    spells,
  };
}

function push<T>(list: T[], v: T, max: number): void {
  list.push(v);
  while (list.length > max) table.remove(list, 1);
}
const record = (why: string) => push(db.data.samples, sample(why), 12);

let fight = 0;
events
  .on("PLAYER_ENTERING_WORLD", () => {
    scanBars();
    record("login");
  })
  .on("ACTIONBAR_SLOT_CHANGED", () => !InCombatLockdown() && scanBars())
  .on("PLAYER_REGEN_DISABLED", () => {
    const mine = ++fight;
    C_Timer.NewTicker(2, () => mine === fight && InCombatLockdown() && record("in combat"), 4);
  })
  .on("PLAYER_REGEN_ENABLED", () => record("combat end"))
  .on("UNIT_SPELLCAST_SUCCEEDED", (unit, _guid, spellID) => {
    if (issecretvalue(unit) || unit !== "player") return;
    const name = attempt(() => (issecretvalue(spellID) ? "?" : tostring(C_Spell.GetSpellName(spellID))));
    push(db.data.casts, string.format("%s combat=%s id=%s %s", date("%H:%M:%S"), tostring(InCombatLockdown()), show(spellID), name), 30);
  })
  .on("UNIT_AURA", (unit, info) => {
    if (issecretvalue(unit) || (unit !== "target" && unit !== "player") || !InCombatLockdown()) return;
    const added = issecretvalue(info) ? "SECRET info" : info.addedAuras === undefined ? "no adds" : attempt(() => auraText(info.addedAuras![0]));
    push(db.data.auraEvents, string.format("%s %s %s", date("%H:%M:%S"), unit, added), 30);
  });

slash("ROTATIONPROBE", "/rprobe").fallback(() => {
  scanBars();
  record("manual");
  print(string.format("|cff33ff99RotationProbe|r: %d samples; /reload to save.", db.data.samples.length));
});
