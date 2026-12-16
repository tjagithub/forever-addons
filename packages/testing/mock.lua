-- Usage: luajit mock.lua <bundle.lua>
-- Minimal WoW client stand-in: widgets record every method call; events and slash commands can be fired.
local frames, output, combat = {}, {}, false
local secrets = setmetatable({}, { __mode = "k" })
local Methods, Meta = {}, {}

local function record(self, name, ...)
  local log = self.__calls[name]
  if not log then
    log = {}
    self.__calls[name] = log
  end
  log[#log + 1] = { ... }
end

Meta.__index = function(_, key)
  local impl = Methods[key]
  return function(self, ...)
    record(self, key, ...)
    if impl then return impl(self, ...) end
  end
end

local function widget(kind, name, parent)
  local w = setmetatable({ __kind = kind, __name = name, __parent = parent, __calls = {}, __scripts = {}, __events = {}, __shown = true }, Meta)
  frames[#frames + 1] = w
  if name then _G[name] = w end
  return w
end

function Methods.SetScript(self, script, fn) self.__scripts[script] = fn end
function Methods.GetScript(self, script) return self.__scripts[script] end
function Methods.RegisterEvent(self, event) self.__events[event] = true end
function Methods.RegisterUnitEvent(self, event, u1, u2) self.__events[event] = { u1, u2 } end
function Methods.UnregisterEvent(self, event) self.__events[event] = nil end
function Methods.IsEventRegistered(self, event) return self.__events[event] ~= nil end
function Methods.CreateFontString(self, name) return widget("FontString", name, self) end
function Methods.CreateTexture(self, name) return widget("Texture", name, self) end
function Methods.CreateLine(self, name) return widget("Line", name, self) end
function Methods.CreateAnimationGroup(self) return widget("AnimationGroup", nil, self) end
function Methods.CreateAnimation(self) return widget("Animation", nil, self) end
function Methods.Show(self) self.__shown = true end
function Methods.Hide(self) self.__shown = false end
function Methods.SetShown(self, shown) self.__shown = not not shown end
function Methods.IsShown(self) return self.__shown end
function Methods.GetName(self) return self.__name end
function Methods.GetParent(self) return self.__parent end
function Methods.SetParent(self, parent) self.__parent = parent end

UIParent = widget("Frame", "UIParent")
SlashCmdList = {}
function CreateFrame(kind, name, parent) return widget(kind, name, parent) end
function InCombatLockdown() return combat end
function issecretvalue(value) return secrets[value] ~= nil end
function makeSecret(value)
  local s = setmetatable({}, { __tostring = function() return "<secret>" end })
  secrets[s] = true
  return s
end
function print(...)
  local parts = {}
  for i = 1, select("#", ...) do parts[i] = tostring((select(i, ...))) end
  output[#output + 1] = table.concat(parts, " ")
end
function printed() return output end
function calls(w, method) return w.__calls[method] end
function stub(name, fn) _G[name] = fn end

function fire(event, ...)
  local unit = ...
  for _, f in ipairs(frames) do
    local reg = f.__events[event]
    if reg == true or (reg and (reg[1] == unit or reg[2] == unit)) then
      local handler = f.__scripts.OnEvent
      if handler then handler(f, event, ...) end
    end
  end
end

function setCombat(inCombat)
  combat = inCombat
  if not inCombat then fire("PLAYER_REGEN_ENABLED") end
end

function runSlash(line)
  local alias, rest = line:match("^(%S+)%s*(.-)$")
  for key, value in pairs(_G) do
    if type(key) == "string" and value == alias and key:match("^SLASH_") then
      return SlashCmdList[key:match("^SLASH_(.-)%d+$")](rest, nil)
    end
  end
  error("no slash command " .. tostring(alias))
end

assert(loadfile(arg[1]))("TestAddon", {})
