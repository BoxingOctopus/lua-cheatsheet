-- A few lines that keep one file running on 5.1, LuaJIT and 5.4+
local unpack = table.unpack or unpack
local load = loadstring or load
local pack = table.pack or function(...) return { n = select("#", ...), ... } end

print(unpack({ 1, 2 }))        --> 1	2
print(pack(nil, nil).n)        --> 2
print(load("return 6 * 7")())  --> 42
