local moons = { "Io", "Europa", "Ganymede" }
for i, moon in ipairs(moons) do  -- stops at the first nil
  print(i, moon)
end
--> 1	Io
--> 2	Europa
--> 3	Ganymede

local radius = { Io = 1822 }
for key, value in pairs(radius) do  -- every key, any order
  print(key, value)                 --> Io	1822
end
