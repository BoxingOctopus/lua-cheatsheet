#!/usr/bin/env bash
# Compile the C examples against Lua 5.4 and check what they print. Needs lua5.4 and liblua5.4-dev.
set -euo pipefail
src="$(cd "$(dirname "$0")/../src/c" && pwd)"
out="$(mktemp -d)"
trap 'rm -rf "$out"' EXIT
flags=(-Wall -Wextra -Werror -I/usr/include/lua5.4)

cc "${flags[@]}" "$src/host.c" -llua5.4 -o "$out/host"
for name in vec counter; do cc "${flags[@]}" -shared -fPIC "$src/$name.c" -o "$out/$name.so"; done

cd "$out"
[ "$(./host)" = 42 ]
[ "$(lua5.4 -e 'print(require("vec").sum{1, 2, 3})')" = 6.0 ]
[ "$(lua5.4 -e 'local c = require("counter")(); c:inc(); print(c:inc())')" = 2 ]
echo "C examples passed"
