local function divmod(a, b)
  return math.floor(a / b), a % b  -- two results
end

local q, r = divmod(17, 5)
print(q, r)             --> 3	2
print((divmod(17, 5)))  --> 3
-- ^ extra parentheses keep only the first value

local function greet(who)
  who = who or "world"  -- default argument
  return "hello, " .. who
end
print(greet())          --> hello, world
print(greet "Luna")     --> hello, Luna
