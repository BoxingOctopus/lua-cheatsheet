-- shapes.lua would hold this body. package.preload stands in for the file.
package.preload["shapes"] = function()
  local M = {}
  local function square(x) return x * x end  -- private

  function M.area(r) return math.floor(3.14159 * square(r)) end
  return M  -- what require() returns
end

local shapes = require("shapes")
print(shapes.area(2))                      --> 12
print(require("shapes") == shapes)         --> true
print(package.loaded["shapes"] == shapes)  --> true
