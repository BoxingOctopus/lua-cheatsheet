local function source(list)
  return coroutine.wrap(function()
    for _, v in ipairs(list) do coroutine.yield(v) end
  end)
end

local function filter(keep, input)
  return coroutine.wrap(function()
    for v in input do
      if keep(v) then coroutine.yield(v) end
    end
  end)
end

local even = function(n) return n % 2 == 0 end
for n in filter(even, source { 1, 2, 3, 4 }) do print(n) end
--> 2
--> 4
