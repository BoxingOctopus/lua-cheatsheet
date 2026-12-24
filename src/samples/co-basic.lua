local co = coroutine.create(function(a)
  print("got", a)  --> got	1
  local b = coroutine.yield("first")
  print("got", b)
  return "done"
end)

print(coroutine.resume(co, 1))  --> true	first
print(coroutine.status(co))     --> suspended
print(coroutine.resume(co, 2))
--> got	2
--> true	done
print(coroutine.status(co))     --> dead
print(coroutine.resume(co))     --> false	cannot resume dead coroutine
