local MAX <const> = 100  -- can't be reassigned

local function open(name)
  return setmetatable({}, {
    __close = function() print("closing " .. name) end
  })
end

do
  local a <close> = open("a")
  local b <close> = open("b")
  print("working, max " .. MAX)  --> working, max 100
end                              -- closed in reverse order
--> closing b
--> closing a
