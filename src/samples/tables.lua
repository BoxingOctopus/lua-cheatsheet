local planet = {
  "first", "second",     -- planet[1], planet[2]
  name = "Jupiter",      -- planet.name
  ["day length"] = 9.9,  -- keys can be any value
}
planet.moons = 95        -- add
planet[1] = "changed"    -- update
planet.name = nil        -- remove

print(planet[1], planet.moons, planet.name)
--> changed	95	nil
print(planet["day length"])  --> 9.9

local same = planet  -- copies the reference, not the table
same.moons = 0
print(planet.moons)  --> 0
