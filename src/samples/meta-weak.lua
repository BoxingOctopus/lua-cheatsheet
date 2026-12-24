-- Weak keys: an entry goes away once nothing else uses its key
local cache = setmetatable({}, { __mode = "k" })
local key = {}
cache[key] = "expensive result"

collectgarbage()
print(cache[key])  --> expensive result

key = nil
collectgarbage()
print(next(cache))  --> nil
