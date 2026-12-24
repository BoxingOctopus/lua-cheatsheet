global print, load  -- from here on, only declared globals exist
global VERSION = "1.0"
print(VERSION)      --> 1.0

-- Misspell a name and the chunk no longer compiles:
print(load("global count = 0; cuont = 1"))
--> nil	[string "global count = 0; cuont = 1"]:1: variable 'cuont' not declared
