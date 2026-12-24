local ok, err = pcall(function() error("boom", 0) end)
print(ok, err)  --> false	boom

-- Errors can be any value, so a table can carry details
local ok, e = pcall(error, { code = 404 })
print(e.code)  --> 404

-- The convention for expected failures: nil plus a message
local function port(s)
  local n = tonumber(s)
  if not n then return nil, "not a number: " .. s end
  return n
end
print(port("80"))    --> 80
print(port("http"))  --> nil	not a number: http

-- assert turns that convention into an error
print(pcall(assert, port("http")))  --> false	not a number: http
