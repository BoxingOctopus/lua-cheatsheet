local function counter()
  local n = 0  -- an upvalue: it outlives the call
  return function()
    n = n + 1
    return n
  end
end

local a, b = counter(), counter()
print(a(), a(), b())  --> 1	2	1
