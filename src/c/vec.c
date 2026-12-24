#include <lua.h>
#include <lauxlib.h>

/* vec.sum{1, 2, 3} --> 6.0 */
static int l_sum(lua_State *L) {
  luaL_checktype(L, 1, LUA_TTABLE);
  lua_Integer n = luaL_len(L, 1);
  lua_Number total = 0;
  for (lua_Integer i = 1; i <= n; i++) {
    lua_geti(L, 1, i);                 /* push t[i]  */
    total += luaL_checknumber(L, -1);
    lua_pop(L, 1);                     /* drop it    */
  }
  lua_pushnumber(L, total);
  return 1;                            /* one result */
}

static const luaL_Reg funcs[] = {
  {"sum", l_sum},
  {NULL, NULL}
};

int luaopen_vec(lua_State *L) {        /* require "vec" calls this */
  luaL_newlib(L, funcs);
  return 1;
}
