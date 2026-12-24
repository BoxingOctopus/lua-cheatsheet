local Animal = {}
Animal.__index = Animal
function Animal.new(name) return setmetatable({ name = name }, Animal) end
function Animal:speak() return self.name .. " makes a sound" end
function Animal:rename(name) self.name = name; return self end

local Dog = setmetatable({}, { __index = Animal })  -- Dog falls back to Animal
Dog.__index = Dog                                   -- instances fall back to Dog

function Dog.new(name)
  return setmetatable(Animal.new(name), Dog)
end
function Dog:speak()
  return Animal.speak(self) .. ": woof"  -- call the parent
end

local d = Dog.new("Rex")
print(d:speak())               --> Rex makes a sound: woof
print(d:rename("Laika").name)  --> Laika
