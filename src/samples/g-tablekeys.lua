local t = {}
t[1], t["1"] = "number", "string"
print(t[1], t["1"])  --> number	string

local key = "name"
t.key = "literal"     -- the string "key"
t[key] = "variable"   -- the value of key: "name"
print(t.key, t.name)  --> literal	variable

print({} == {})  --> false
