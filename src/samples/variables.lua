local name = "Luna"  -- local: visible until the block ends
local a, b = 1, 2
a, b = b, a          -- swap, no temp variable needed
print(name, a, b)    --> Luna	2	1

score = 10       -- no `local`: this is a global
print(_G.score)  --> 10
print(missing)   --> nil

do
  local name = "inner"  -- shadows the outer name
  print(name)           --> inner
end
print(name)             --> Luna
