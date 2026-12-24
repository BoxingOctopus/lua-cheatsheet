-- main.lua
local x = 0

function love.update(dt)  -- seconds since last frame
  x = (x + 120 * dt) % love.graphics.getWidth()
end

function love.draw()
  love.graphics.circle("fill", x, 200, 24)
end
