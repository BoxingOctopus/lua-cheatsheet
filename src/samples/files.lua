local path = os.tmpname()

local f = assert(io.open(path, "w"))  -- modes: r w a r+ w+ a+, b for binary
f:write("one\n", "two\n")
f:close()

for line in io.lines(path) do print(line) end
--> one
--> two

local f = assert(io.open(path))
local all = f:read("a")  -- "a" all, "l" line, "n" number
f:close()
print(#all)              --> 8

print(io.open("/no/such/file"))  --> nil	/no/such/file: No such file or directory	2
os.remove(path)
