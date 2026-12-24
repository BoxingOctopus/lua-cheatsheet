local function copy(value)  -- deep copy, no cycles
  if type(value) ~= "table" then return value end
  local out = {}
  for k, v in pairs(value) do out[k] = copy(v) end
  return setmetatable(out, getmetatable(value))
end

local a = { pos = { x = 1 } }
local b = copy(a)
b.pos.x = 99
print(a.pos.x, b.pos.x)  --> 1	99
