-- __index as a function: compute the value, then cache it
local squares = setmetatable({}, {
  __index = function(t, n)
    local v = n * n
    rawset(t, n, v)
    return v
  end
})
print(squares[12], rawget(squares, 12))  --> 144	144
print(rawget(squares, 5))                --> nil
