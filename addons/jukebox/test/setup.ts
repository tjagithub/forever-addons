// The mock has no UISpecialFrames; this must load before the window does.
(_G as unknown as Record<string, unknown>)["UISpecialFrames"] = [];
export {};
