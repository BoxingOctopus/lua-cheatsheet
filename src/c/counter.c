#include <lua.h>
#include <lauxlib.h>

typedef struct { int n; } Counter;

static int counter_new(lua_State *L) {
  Counter *c = lua_newuserdatauv(L, sizeof *c, 0);
  c->n = 0;
  luaL_setmetatable(L, "Counter");
  return 1;
}

static int counter_inc(lua_State *L) {
  Counter *c = luaL_checkudata(L, 1, "Counter");  /* type-checked */
  lua_pushinteger(L, ++c->n);
  return 1;
}

static const luaL_Reg methods[] = {{"inc", counter_inc}, {NULL, NULL}};

int luaopen_counter(lua_State *L) {
  luaL_newmetatable(L, "Counter");
  luaL_newlib(L, methods);
  lua_setfield(L, -2, "__index");      /* metatable.__index = methods */
  lua_pushcfunction(L, counter_new);
  return 1;                            /* require returns the constructor */
}
