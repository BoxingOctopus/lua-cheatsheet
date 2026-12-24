#include <stdio.h>
#include <lua.h>
#include <lauxlib.h>
#include <lualib.h>

int main(void) {
  lua_State *L = luaL_newstate();
  luaL_openlibs(L);

  if (luaL_dostring(L, "function add(a, b) return a + b end") != LUA_OK) {
    fprintf(stderr, "%s\n", lua_tostring(L, -1));
    lua_close(L);
    return 1;
  }

  lua_getglobal(L, "add");             /* push the function  */
  lua_pushinteger(L, 40);              /* push its arguments */
  lua_pushinteger(L, 2);

  if (lua_pcall(L, 2, 1, 0) != LUA_OK) /* 2 args, 1 result   */
    fprintf(stderr, "%s\n", lua_tostring(L, -1));
  else
    printf("%lld\n", (long long)lua_tointeger(L, -1));

  lua_pop(L, 1);                       /* leave the stack as you found it */
  lua_close(L);
  return 0;
}
