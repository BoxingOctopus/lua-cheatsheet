-- Rate limit. KEYS[1] is the counter, ARGV[1] the limit
-- and ARGV[2] the window in seconds.
local hits = redis.call("INCR", KEYS[1])
if hits == 1 then
  redis.call("EXPIRE", KEYS[1], ARGV[2])
end
return hits <= tonumber(ARGV[1]) and 1 or 0
