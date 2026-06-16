# Common Python Anti-patterns

## Mutable Default Arguments
Never use mutable objects as default arguments in function definitions.

BAD:
def append_to(element, to=[]):
    to.append(element)
    return to

GOOD:
def append_to(element, to=None):
    if to is None:
        to = []
    to.append(element)
    return to

## Not Using Context Managers
Always use context managers for file operations and resource management.

BAD:
f = open('file.txt', 'r')
data = f.read()
f.close()

GOOD:
with open('file.txt', 'r') as f:
    data = f.read()

## Using type() Instead of isinstance()
Always use isinstance() for type checking.

BAD:
if type(x) == int:
    pass

GOOD:
if isinstance(x, int):
    pass

## Not Using Enumerate
Use enumerate() when you need both index and value.

BAD:
for i in range(len(items)):
    print(i, items[i])

GOOD:
for i, item in enumerate(items):
    print(i, item)

## Catching Generic Exceptions
Never catch generic Exception without re-raising or logging.

BAD:
try:
    do_something()
except:
    pass

GOOD:
try:
    do_something()
except ValueError as e:
    logger.error(f"Value error: {e}")
    raise

## Not Using List Comprehensions
Use list comprehensions instead of map/filter for simple transformations.

BAD:
result = list(map(lambda x: x * 2, items))

GOOD:
result = [x * 2 for x in items]

## Global Variables
Avoid using global variables. Use function parameters and return values instead.

## Missing __main__ Guard
Always protect top-level executable code with if __name__ == '__main__':.

BAD:
def main():
    print("Hello")
main()

GOOD:
def main():
    print("Hello")

if __name__ == '__main__':
    main()
