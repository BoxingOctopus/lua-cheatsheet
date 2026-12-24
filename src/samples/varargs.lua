local function sum(...)
  local total = 0
  for i = 1, select("#", ...) do  -- "#" counts nils too
    total = total + (select(i, ...) or 0)
  end
  return total
end
print(sum(1, nil, 3))             --> 4

local args = table.pack("a", nil, "c")  -- .n is the count
print(args.n, args[3])                  --> 3	c
print(table.unpack({ 10, 20, 30 }))     --> 10	20	30
