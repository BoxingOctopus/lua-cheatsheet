local t = { "b", "c" }
t[#t + 1] = "d"              -- append
table.insert(t, 1, "a")      -- insert at the front
print(table.concat(t, ","))  --> a,b,c,d
print(table.remove(t))       --> d
print(table.remove(t, 1))    --> a
print(#t, t[1], t[#t])       --> 2	b	c

table.sort(t, function(x, y) return x > y end)
print(table.concat(t, " > "))  --> c > b
