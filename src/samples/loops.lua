for i = 1, 3 do io.write(i, " ") end  -- both ends included
print()                               --> 1 2 3 

for i = 10, 1, -4 do io.write(i, " ") end  -- with a step
print()                                    --> 10 6 2 

local n = 3
while n > 0 do n = n - 1 end
print(n)  --> 0

repeat
  local done = n >= 2  -- visible in `until`
  n = n + 1
until done
print(n)               --> 3
