-- pandoc input.md --lua-filter=shout.lua -o out.html
function Strong(el)
  return pandoc.SmallCaps(el.content)
end

function Header(el)
  el.level = el.level + 1
  return el
end
