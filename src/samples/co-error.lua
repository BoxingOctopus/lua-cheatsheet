local co = coroutine.create(function() error("lost signal", 0) end)

-- resume never throws. It returns false plus the error, so check it.
print(coroutine.resume(co))  --> false	lost signal

-- wrap passes the error on to the caller
local step = coroutine.wrap(function() error("lost signal", 0) end)
print(pcall(step))  --> false	lost signal
