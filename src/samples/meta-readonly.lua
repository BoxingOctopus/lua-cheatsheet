-- __newindex fires only for keys the table doesn't have,
-- so keep the proxy empty and the data elsewhere.
local function readonly(data)
  return setmetatable({}, {
    __index = data,
    __newindex = function(_, key)
      error("read-only: " .. key, 0)
    end,
  })
end

local config = readonly { port = 8080 }
print(config.port)  --> 8080
print(pcall(function() config.port = 1 end))
--> false	read-only: port
