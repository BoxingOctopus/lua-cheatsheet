local Vec = {}
Vec.__index = Vec

local function vec(x, y) return setmetatable({ x = x, y = y }, Vec) end

Vec.__add = function(a, b) return vec(a.x + b.x, a.y + b.y) end
Vec.__eq  = function(a, b) return a.x == b.x and a.y == b.y end
Vec.__len = function() return 2 end
Vec.__tostring = function(v) return "(" .. v.x .. ", " .. v.y .. ")" end
Vec.__call = function(v, k) return vec(v.x * k, v.y * k) end

local p = vec(1, 2) + vec(3, 4)
print(tostring(p))         --> (4, 6)
print(p == vec(4, 6), #p)  --> true	2
print(tostring(p(10)))     --> (40, 60)
