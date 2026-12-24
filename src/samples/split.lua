local function trim(s)
  return (s:gsub("^%s+", ""):gsub("%s+$", ""))
end

local function split(s, sep)  -- sep is one plain character
  local out = {}
  for part in (s .. sep):gmatch("(.-)%" .. sep) do
    out[#out + 1] = part
  end
  return out
end

print("[" .. trim("  hi  ") .. "]")  --> [hi]
print(#split("a,,c", ","))           --> 3
