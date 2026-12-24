local tasks = {}
local function spawn(fn, ...)
  local args = { ... }
  tasks[#tasks + 1] = coroutine.create(function() fn((unpack or table.unpack)(args)) end)
end

local function run()  -- round robin until all are dead
  while #tasks > 0 do
    local co = table.remove(tasks, 1)
    assert(coroutine.resume(co))
    if coroutine.status(co) ~= "dead" then tasks[#tasks + 1] = co end
  end
end

local function job(name, steps)
  for i = 1, steps do
    print(name, i)
    coroutine.yield()  -- let the others have a turn
  end
end

spawn(job, "A", 2)
spawn(job, "B", 1)
run()
--> A	1
--> B	1
--> A	2
