-- Usage: luajit dump.lua <out.json> <doc.lua>...
-- Loads Blizzard_APIDocumentationGenerated files and writes their tables as JSON.
local docs = {}
APIDocumentation = { AddDocumentationTable = function(_, t) docs[#docs + 1] = t end }
-- Defaults reference Enum.X.Y / Constants.X.Y; stand-ins record the path as a string.
local paths = setmetatable({}, { __mode = "k" })
local function path(name)
  local op = function() return path(name) end
  local p = setmetatable({}, { __index = function(_, k) return path(name .. "." .. k) end, __add = op, __sub = op, __mul = op, __div = op, __unm = op })
  paths[p] = name
  return p
end
Enum, Constants = path("Enum"), path("Constants")
for i = 2, #arg do
  local chunk, err = loadfile(arg[i])
  local ok = false
  if chunk then ok, err = pcall(chunk) end
  if not ok then io.stderr:write("skip ", arg[i], ": ", tostring(err), "\n") end
end

local ESC = { ['"'] = '\\"', ["\\"] = "\\\\", ["\n"] = "\\n", ["\r"] = "\\r", ["\t"] = "\\t" }
local function str(s)
  return '"' .. s:gsub('[%c"\\]', function(c) return ESC[c] or string.format("\\u%04x", c:byte()) end) .. '"'
end
local function isArray(t)
  local n = 0
  for _ in pairs(t) do n = n + 1 end
  return n == #t
end
local function encode(v, buf)
  local ty = type(v)
  if ty == "table" and paths[v] then
    buf[#buf + 1] = str(paths[v])
  elseif ty == "table" then
    if isArray(v) then
      buf[#buf + 1] = "["
      for i = 1, #v do
        if i > 1 then buf[#buf + 1] = "," end
        encode(v[i], buf)
      end
      buf[#buf + 1] = "]"
    else
      local keys = {}
      for k in pairs(v) do keys[#keys + 1] = k end
      table.sort(keys, function(a, b) return tostring(a) < tostring(b) end)
      buf[#buf + 1] = "{"
      for i, k in ipairs(keys) do
        if i > 1 then buf[#buf + 1] = "," end
        buf[#buf + 1] = str(tostring(k)) .. ":"
        encode(v[k], buf)
      end
      buf[#buf + 1] = "}"
    end
  elseif ty == "string" then
    buf[#buf + 1] = str(v)
  elseif ty == "number" then
    if v ~= v or v == math.huge or v == -math.huge then buf[#buf + 1] = "null"
    elseif v == math.floor(v) and math.abs(v) < 2 ^ 53 then buf[#buf + 1] = string.format("%d", v)
    else buf[#buf + 1] = string.format("%.17g", v) end
  elseif ty == "boolean" then
    buf[#buf + 1] = tostring(v)
  else
    buf[#buf + 1] = "null"
  end
end

local buf = {}
encode(docs, buf)
local f = assert(io.open(arg[1], "w"))
f:write(table.concat(buf))
f:close()
io.write(#docs, " documentation tables\n")
