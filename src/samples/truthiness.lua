-- Only nil and false are falsy. 0 and "" are true.
print(0 and "yes")       --> yes
print("" and "yes")      --> yes
print(nil or "default")  --> default

-- a and b or c: works as a ternary while b is truthy
local n = 7
print(n % 2 == 0 and "even" or "odd")  --> odd
