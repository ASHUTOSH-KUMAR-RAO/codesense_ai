# PEP 8 Style Guide for Python

## Indentation
Use 4 spaces per indentation level. Never mix tabs and spaces.
Continuation lines should align wrapped elements either vertically or using a hanging indent.

## Maximum Line Length
Limit all lines to a maximum of 79 characters.
For docstrings or comments, limit to 72 characters.
The preferred way to wrap long lines is by using Python's implied line continuation inside parentheses, brackets and braces.

## Blank Lines
Surround top-level function and class definitions with two blank lines.
Method definitions inside a class are surrounded by a single blank line.
Extra blank lines may be used to separate groups of related functions.

## Imports
Imports should be on separate lines.
Always put imports at the top of the file, after module comments and docstrings.
Imports should be grouped in the following order:
1. Standard library imports
2. Related third party imports
3. Local application/library specific imports

## Whitespace in Expressions
Avoid extraneous whitespace immediately inside parentheses, brackets or braces.
Avoid whitespace before a colon, semicolon, or comma.
In slice assignments, treat the colon as a binary operator.

## Comments
Comments should be complete sentences.
Block comments generally consist of one or more paragraphs.
Inline comments should be separated by at least two spaces from the statement.
Write docstrings for all public modules, functions, classes, and methods.

## Naming Conventions
- Module names: short, all-lowercase, underscores allowed
- Class names: CapWords (CamelCase)
- Function names: lowercase_with_underscores
- Variable names: lowercase_with_underscores
- Constants: ALL_CAPS_WITH_UNDERSCORES
- Private: _single_leading_underscore
- Name mangling: __double_leading_underscore

## Programming Recommendations
Use is or is not when comparing to None, never == or !=.
Use isinstance() for type checking instead of type().
Use def statements instead of assigning lambda expressions.
Be consistent in return statements.
Use ''.startswith() and ''.endswith() instead of string slicing.
Object type comparisons should use isinstance().
