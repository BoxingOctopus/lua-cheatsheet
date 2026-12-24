-- coroutine.wrap gives a function, which `for` can call
local function fib(max)
  return coroutine.wrap(function()
    local a, b = 0, 1
    while a <= max do
      coroutine.yield(a)
      a, b = b, a + b
    end
  end)
end

local out = {}
for n in fib(30) do out[#out + 1] = n end
print(table.concat(out, " "))  --> 0 1 1 2 3 5 8 13 21
