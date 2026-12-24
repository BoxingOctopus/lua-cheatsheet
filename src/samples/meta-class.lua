local Animal = {}
Animal.__index = Animal  -- missing keys fall back here

function Animal.new(name)
  return setmetatable({ name = name }, Animal)
end

function Animal:speak()  -- the colon adds `self`
  return self.name .. " makes a sound"
end

local a = Animal.new("Rex")
print(a:speak())           --> Rex makes a sound
print(a.speak(a))          --> Rex makes a sound
print(rawget(a, "speak"))  --> nil
