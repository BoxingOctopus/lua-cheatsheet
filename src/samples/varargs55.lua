local function log(...args)  -- the varargs, as a table
  for i = 1, args.n do
    io.write(tostring(args[i]), i < args.n and ", " or "\n")
  end
end
log("a", nil, "c")           --> a, nil, c
