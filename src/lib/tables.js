// Reference tables for the cheat sheet. Each row is [code, description, output].
// `output` is what `print(code)` prints: scripts/check_samples.py runs every one of them, so
// don't type a result by hand without running it. Rows without output are only syntax-checked.
// An optional fourth item is the program to run instead, for rows that aren't an expression.
// Descriptions are trusted, hand-written HTML.

export const tables = {
	types: [
		['type(nil)', 'Absence of a value. Assigning it to a table field deletes the field.', 'nil'],
		['type(true)', '<code>true</code> or <code>false</code>.', 'boolean'],
		['type(42)', 'Integers and floats share one type.', 'number'],
		['type("moon")', 'Immutable bytes, any encoding, zeros allowed.', 'string'],
		['type({})', 'The only data structure: lists, maps, objects, modules.', 'table'],
		['type(print)', 'First-class values, written in Lua or C.', 'function'],
		['type(coroutine.create(print))', 'A coroutine, not an OS thread.', 'thread'],
		['type(io.stdout)', 'A block of C data, such as an open file.', 'userdata']
	],
	operators: [
		['7 // 2, 7 % 2', 'Floor division and modulo.', '3\t1'],
		['-7 // 2, -7 % 2', 'Both round towards minus infinity, so the remainder takes the sign of the divisor.', '-4\t1'],
		['7 / 2, 2 ^ 10', 'Division and power always give a float.', '3.5\t1024.0'],
		['"a" .. "b" .. 1', 'Concatenate. Numbers convert to strings.', 'ab1'],
		['#"moon", #{ 10, 20 }', 'Length: bytes in a string, or the size of a sequence.', '4\t2'],
		['1 ~= 2, not nil', 'Not equal is <code>~=</code>. There is no <code>!=</code>.', 'true\ttrue'],
		['nil or "default"', '<code>or</code> gives the first truthy operand.', 'default'],
		['5 & 3, 5 | 3, 5 ~ 3', 'Bitwise and, or, exclusive or. Older LuaJIT builds use the <code>bit</code> library instead.', '1\t7\t6'],
		['~0, 1 << 4, 256 >> 4', 'Bitwise not, and shifts.', '-1\t16\t16'],
		['2 ^ 3 ^ 2', 'Power and <code>..</code> are right-associative.', '512.0'],
		['-2 ^ 2', 'Power binds tighter than unary minus.', '-4.0']
	],
	tablelib: [
		['table.concat({ 1, 2, 3 }, "-")', 'Join strings and numbers.', '1-2-3'],
		['table.unpack({ "a", "b" })', 'Spread a list into separate values.', 'a\tb'],
		['table.pack("a", nil).n', 'Collect arguments, keeping the count.', '2'],
		['#table.move({ 1, 2, 3 }, 1, 3, 2, { 0 })', 'Copy items 1 to 3 into another table, starting at 2.', '4'],
		['next({}) == nil', 'Is the table empty? <code>#t == 0</code> misses non-list keys.', 'true'],
		['table.insert(t, 1, "x")', 'Insert at a position. Leave the position out to append.'],
		['table.remove(t, 1)', 'Remove and return. Leave the position out to pop the last item.'],
		['table.sort(t, function(a, b) return a.age < b.age end)', 'Sort in place. The order of equal items isn’t kept.'],
		['type(table.create(1000))', 'Make a table with room for 1000 list items already reserved.', 'table']
	],
	strings: [
		['("moon"):upper()', 'Every string function also works as a method.', 'MOON'],
		['("moon"):sub(2, 3)', 'Characters 2 to 3, both included.', 'oo'],
		['("moon"):sub(-2)', 'Negative positions count from the end.', 'on'],
		['("moon"):rep(3, " ")', 'Repeat, with an optional separator.', 'moon moon moon'],
		['("moon"):reverse()', 'Reverse the bytes.', 'noom'],
		['("moon"):byte(1), string.char(109)', 'Between characters and byte values.', '109\tm'],
		['("moonlight"):find("light")', 'Start and end position, or nil.', '5\t9'],
		['("%5.2f|%-5s|%05d"):format(3.14159, "ab", 42)', 'C-style formats: precision, left-align, zero-pad.', ' 3.14|ab   |00042'],
		['("%q"):format(\'say "hi"\')', 'Quote a string so Lua can read it back.', '"say \\"hi\\""'],
		['("%x %X %s"):format(255, 255, true)', 'Hex, and <code>%s</code> for anything.', 'ff FF true'],
		['#"é", utf8.len("é")', 'Bytes against characters.', '2\t1'],
		['utf8.char(9789, 9790)', 'Code points to a UTF-8 string.', '☽☾'],
		['tostring(12), tonumber("0x1F"), tonumber("ff", 16)', 'Convert, with an optional base.', '12\t31\t255']
	],
	patterns: [
		['("Lua 5.5"):match("%d%.%d")', '<code>%d</code> is a digit. <code>%</code> escapes punctuation.', '5.5'],
		['("key = value"):match("^(%w+)%s*=%s*(%w+)$")', '<code>^</code> and <code>$</code> anchor both ends.', 'key\tvalue'],
		['("<b>x</b>"):match("<.->")', '<code>-</code> repeats as few times as possible.', '<b>'],
		['("<b>x</b>"):match("<.*>")', '<code>*</code> repeats as many times as possible.', '<b>x</b>'],
		['("a,b;c"):gsub("[,;]", " ")', 'A set. <code>gsub</code> also returns the number of replacements.', 'a b c\t2'],
		['("hello world"):gsub("(%w+) (%w+)", "%2 %1")', '<code>%1</code> and <code>%2</code> refer to captures.', 'world hello\t1'],
		['("THE (quick) fox"):find("%((%a+)%)")', 'Positions, then captures.', '5\t11\tquick'],
		['("moon"):match("()oo()")', 'An empty capture gives a position.', '2\t4'],
		['("THE END"):gsub("%f[%a]%a+", string.lower)', '<code>%f[set]</code> matches the edge where the set begins.', 'the end\t2']
	],
	math: [
		['math.type(1), math.type(1.0), math.type("1")', 'Integer, float, or not a number.', 'integer\tfloat\tnil'],
		['math.floor(3.7), math.ceil(3.2)', 'Round down and up, to an integer.', '3\t4'],
		['math.floor(3.5 + 0.5)', 'Round to nearest. There is no <code>math.round</code>.', '4'],
		['math.max(3, 9, 4), math.min(3, 9, 4)', 'Any number of arguments.', '9\t3'],
		['math.modf(3.25)', 'Whole part and fraction.', '3\t0.25'],
		['math.huge, -math.huge', 'Infinity.', 'inf\t-inf'],
		['0/0 == 0/0', 'NaN is not equal to itself.', 'false'],
		['math.maxinteger', 'Integers are 64-bit and wrap around.', '9223372036854775807'],
		['math.tointeger(8.0)', 'Float to integer if exact, otherwise nil.', '8'],
		['math.random()', 'Float from 0 up to, but not including, 1.'],
		['math.random(6)', 'Integer from 1 to 6.'],
		['math.random(10, 20)', 'Integer from 10 to 20.']
	],
	system: [
		['os.time()', 'Seconds since 1970 on common systems.'],
		['os.date("%Y-%m-%d %H:%M")', 'Format the current time.'],
		['os.date("!%H:%M", 3600)', 'A leading <code>!</code> means UTC.', '01:00'],
		['os.date("!*t", 0).year', '<code>*t</code> gives a table of fields.', '1970'],
		['os.clock()', 'CPU seconds used so far. Good for timing code.'],
		['os.getenv("HOME")', 'An environment variable, or nil.'],
		['os.rename("old.txt", "new.txt")', 'Rename. Like <code>os.remove</code>, returns nil plus a message on failure.'],
		['os.execute("ls")', 'Run a shell command. Never pass it untrusted text.'],
		['io.popen("date"):read("a")', 'Run a command and read its output, where the platform allows it.'],
		['io.read("n")', 'Read a number from standard input. <code>"l"</code> reads a line.'],
		['io.stderr:write("oops\\n")', 'Write to standard error.'],
		['collectgarbage("count")', 'Memory in use, in KB.']
	],
	// The matrix on /versions. Which versions have a feature comes from running these.
	features: [
		['unpack(t)', 'Global <code>unpack</code>. Later versions have <code>table.unpack</code>.', 'true', 'print(unpack ~= nil)'],
		['setfenv(f, env)', 'Function environments. Replaced by <code>_ENV</code>.', 'true', 'print(setfenv ~= nil)'],
		['_ENV', 'Globals are fields of a local variable you can replace.', '7', 'local _ENV = { x = 7, print = print }; print(x)'],
		['goto continue', 'Labels and <code>goto</code>.', 'true', 'goto done; ::done:: print(true)'],
		['load("return 1")', 'Load a string. In 5.1 that is <code>loadstring</code>.', '1', 'print(load("return 1")())'],
		['pcall(coroutine.yield)', 'Yield from inside <code>pcall</code>.', 'true', 'local co = coroutine.wrap(function() pcall(coroutine.yield, true) end); print(co())'],
		['#setmetatable(t, mt)', '<code>__len</code> works on tables. LuaJIT needs a build option for it.', '5', 'print(#setmetatable({}, { __len = function() return 5 end }))'],
		['math.type(1)', '64-bit integers alongside floats.', 'integer', 'print(math.type(1))'],
		['a // b', 'Floor division.', '3', 'print(7 // 2)'],
		['a & b, a | b, a ~ b', 'Bitwise operators. Recent LuaJIT builds have them too.', '1', 'print(5 & 3)'],
		['utf8.len(s)', 'The <code>utf8</code> library.', '1', 'print(utf8.len("é"))'],
		['string.pack("<i4", n)', 'Read and write binary data.', '4', 'print(#string.pack("<i4", 1))'],
		['local x <const> = 1', 'Constant and to-be-closed (<code>&lt;close&gt;</code>) variables.', '1', 'local x <const> = 1; print(x)'],
		['coroutine.close(co)', 'Stop a coroutine and close its pending variables.', 'true', 'print(coroutine.close(coroutine.create(print)))'],
		['global x', 'Declared globals: misspelled names become compile errors.', '1', 'global print; global x = 1; print(x)'],
		['function f(...args)', 'Name the varargs and get a table.', '2', 'local function f(...args) return args.n end; print(f(1, 2))'],
		['table.create(n)', 'Reserve space up front.', 'table', 'print(type(table.create(8)))'],
		['for i = 1, 3 do i = 0 end', 'Compiles. 5.5 rejects it: the loop variable is read-only there.', 'true', 'print((loadstring or load)("for i = 1, 3 do i = 0 end") ~= nil)'],
		['require("ffi")', 'Call C functions and use C data types from Lua.', 'true', 'print((pcall(require, "ffi")))']
	]
};
