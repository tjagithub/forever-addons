/** The creature ID in a "Creature-0-server-instance-zone-id-spawn" GUID; undefined for players, pets and secrets. */
export function creatureID(guid: MaybeSecret<string> | undefined): number | undefined {
  if (guid === undefined || issecretvalue(guid)) return undefined;
  const [id] = string.match(guid, "^Creature%-%d+%-%d+%-%d+%-%d+%-(%d+)");
  return id === undefined ? undefined : tonumber(id);
}
