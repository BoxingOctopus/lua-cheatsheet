local t = { 1, 2, 3 }
t[#t] = nil  -- fine: still a sequence
print(#t)    --> 2

local n = 0
for _ in ipairs({ "a", nil, "c" }) do n = n + 1 end
print(n)  --> 1

-- Need nils in a list? Store the count yourself.
local row = { n = 3, "a", nil, "c" }
print(row.n, row[3])  --> 3	c
