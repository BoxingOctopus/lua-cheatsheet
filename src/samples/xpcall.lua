local function handler(err)           -- runs before the stack unwinds
  return "caught: " .. tostring(err)  -- debug.traceback fits here too
end

print(xpcall(function(x)
  if x < 0 then error("negative", 0) end
  return x
end, handler, -1))  --> false	caught: negative
