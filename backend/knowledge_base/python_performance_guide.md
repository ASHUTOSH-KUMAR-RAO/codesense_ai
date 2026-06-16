# Python Performance Guide

## Use Built-in Functions
Built-in functions like map(), filter(), sum() are implemented in C and are faster.

## List Comprehensions vs Loops
List comprehensions are generally faster than equivalent for loops.

SLOW:
result = []
for i in range(1000):
    result.append(i * 2)

FAST:
result = [i * 2 for i in range(1000)]

## Generator Expressions
Use generators for large datasets to save memory.

MEMORY INTENSIVE:
total = sum([x * 2 for x in range(1000000)])

MEMORY EFFICIENT:
total = sum(x * 2 for x in range(1000000))

## String Concatenation
Use join() instead of + for concatenating multiple strings.

SLOW:
result = ""
for s in strings:
    result += s

FAST:
result = "".join(strings)

## Dictionary Lookups
Use dict.get() with default value instead of try/except for missing keys.

## Caching with functools.lru_cache
Cache expensive function results using lru_cache decorator.

from functools import lru_cache

@lru_cache(maxsize=128)
def expensive_function(n):
    return complex_calculation(n)

## Avoid Global Variables
Local variable lookups are faster than global variable lookups.

## Use slots in Classes
Define __slots__ in classes to reduce memory usage when creating many instances.

class Point:
    __slots__ = ['x', 'y']
    def __init__(self, x, y):
        self.x = x
        self.y = y

## Profiling
Always profile before optimizing. Use cProfile or line_profiler.

import cProfile
cProfile.run('your_function()')

## NumPy for Numerical Operations
Use NumPy arrays instead of Python lists for numerical computations.

## Avoid Repeated Attribute Lookups
Cache frequently accessed attributes in local variables.

SLOW:
for i in range(1000):
    obj.method()

FAST:
method = obj.method
for i in range(1000):
    method()
