local line = "2026-12-24 level=warn code=42"

-- Captures come back as separate values
print(line:match("(%d+)-(%d+)-(%d+)"))  --> 2026	12	24

-- Loop over every key=value pair
for key, value in line:gmatch("(%w+)=(%w+)") do
  print(key, value)
end
--> level	warn
--> code	42

-- Replace with a string, a table or a function
print((line:gsub("%d", "#")))                           --> ####-##-## level=warn code=##
print((("$name!"):gsub("%$(%w+)", { name = "Luna" })))  --> Luna!
print((("a-b"):gsub("%a", string.upper)))               --> A-B

-- Balanced pairs, and a plain search with patterns off
print(("f(a(b)c)d"):match("%b()"))  --> (a(b)c)
print(("a.b"):find(".", 1, true))   --> 2	2
