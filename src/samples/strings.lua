local s = 'single or "double"'
local raw = [[C:\new\table]]  -- long string: no escapes
local lines = [==[
first newline is dropped, ]] is fine
]==]
print(s)                      --> single or "double"
print(raw)                    --> C:\new\table
io.write(lines)               --> first newline is dropped, ]] is fine

-- Strings are immutable. Build big ones with table.concat.
local parts = {}
for i = 1, 4 do parts[#parts + 1] = "part" .. i end
print(table.concat(parts, "/"))  --> part1/part2/part3/part4
