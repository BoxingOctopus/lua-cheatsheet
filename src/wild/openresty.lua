-- content_by_lua_file hello.lua;
local args = ngx.req.get_uri_args()
local name = args.name or "world"

ngx.header["Content-Type"] = "text/plain"
ngx.say("hello, ", name)
