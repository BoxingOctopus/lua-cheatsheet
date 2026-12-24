local function two() return 1, 2 end

local a = { two(), two() }  -- the first is cut to one value
print(#a)                   --> 3
local b = { two(), (two()) }
print(#b)                   --> 2
print(two(), "end")         --> 1	end
