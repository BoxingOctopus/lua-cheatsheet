local t = { 1, 2, 2, 3 }
for i = #t, 1, -1 do         -- walk backwards when removing
  if t[i] == 2 then table.remove(t, i) end
end
print(table.concat(t, ","))  --> 1,3
