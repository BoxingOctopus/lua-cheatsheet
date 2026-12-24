local enabled = true
local value = enabled and false or "fallback"
print(value)  --> fallback
-- The middle value is false, so `or` wins. Use a real if:
if enabled then value = false else value = "fallback" end
print(value)  --> false
