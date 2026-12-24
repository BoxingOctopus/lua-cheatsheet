#!/usr/bin/env python3
"""Run every Lua sample on the site against six Lua versions.

A sample's expected output is the text after each `-->` in it, in order. For the reference
tables it is the third item of a row. Everything must pass on Lua 5.4 or 5.5. The full
result goes to src/lib/compat.json, which the site shows as version tags.

    pip install -r scripts/requirements.txt
    python scripts/check_samples.py           # rewrite compat.json
    python scripts/check_samples.py --check   # fail if compat.json is out of date (CI)
"""
import importlib
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
COMPAT = ROOT / "src/lib/compat.json"
VERSIONS = {"5.1": "lua51", "JIT": "luajit21", "5.2": "lua52", "5.3": "lua53", "5.4": "lua54", "5.5": "lua55"}

# Bitwise operators work in the LuaJIT bundled with lupa (late 2026) but not in the older builds
# most programs ship, so these don't get a LuaJIT tag.
NEW_IN_JIT = {"5 & 3, 5 | 3, 5 ~ 3", "~0, 1 << 4, 256 >> 4", "a & b, a | b, a ~ b"}

# Capture print and io.write, so that every version's output can be compared as text.
CAPTURE = """
local out = {}
function print(...)
  local n = select("#", ...)
  for i = 1, n do out[#out + 1] = tostring((select(i, ...))) .. (i < n and "\\t" or "") end
  out[#out + 1] = "\\n"
end
local write = io.write
function io.write(...)
  for i = 1, select("#", ...) do out[#out + 1] = tostring((select(i, ...))) end
end
local compile = loadstring or load
return function(source, name)
  local chunk, err = compile(source, "=" .. name)
  if not chunk then return "compile error: " .. err end
  local ok, err = pcall(chunk)
  if not ok then return table.concat(out) .. "error: " .. tostring(err) end
  return table.concat(out)
end
"""


def run(version, source, name):
    runtime = importlib.import_module(f"lupa.{VERSIONS[version]}").LuaRuntime(encoding="latin-1")
    text = source.encode().decode("latin-1")
    return runtime.execute(CAPTURE)(text, name).encode("latin-1").decode(errors="replace")


def expected(source):
    lines = [line.split("--> ", 1)[1] for line in source.splitlines() if "--> " in line]
    return "".join(line + "\n" for line in lines)


def main():
    failures, compat = [], {"samples": {}, "rows": {}}

    def check(kind, key, source, want, feature=False):
        results = {v: run(v, source, "sample") for v in VERSIONS}
        good = [v for v, got in results.items() if got == want]
        if key in NEW_IN_JIT and "JIT" in good:
            good.remove("JIT")
        # Features may belong to old versions only. Everything else has to work today.
        if not good or (not feature and not {"5.4", "5.5"} & set(good)):
            failures.append(f"{key}\n  want {want!r}\n  5.4  {results['5.4']!r}\n  5.5  {results['5.5']!r}")
        compat[kind][key] = good

    for path in sorted((ROOT / "src/samples").glob("*.lua")):
        source = path.read_text()
        check("samples", path.stem, source, expected(source))

    dump = "import('./src/lib/tables.js').then((m) => console.log(JSON.stringify(m.tables)))"
    tables = json.loads(subprocess.check_output(["node", "-e", dump], cwd=ROOT))
    for name, rows in tables.items():
        for row in rows:
            if len(row) > 2:
                check("rows", row[0], row[3] if len(row) > 3 else f"print({row[0]})", row[2] + "\n", name == "features")
            else:
                # Not run: the output varies, or the call has side effects.
                got = run("5.4", f"local _ = function() return {row[0]} end", "row")
                if got:
                    failures.append(f"{row[0]}\n  {got}")

    if failures:
        sys.exit("\n".join(failures) + f"\n{len(failures)} failed")
    text = json.dumps(compat, indent="\t", ensure_ascii=False) + "\n"
    if "--check" in sys.argv:
        if COMPAT.read_text() != text:
            sys.exit("src/lib/compat.json is out of date. Run python scripts/check_samples.py")
    else:
        COMPAT.write_text(text)
    print(f"{len(compat['samples'])} samples and {len(compat['rows'])} table rows passed")


main()
