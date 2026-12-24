local t = { "a", "b", "c" }
print(t[1], t[0])         --> a	nil
print(("lua"):sub(1, 1))  --> l
t[0] = "zero"             -- allowed, but # ignores it
print(#t)                 --> 3
