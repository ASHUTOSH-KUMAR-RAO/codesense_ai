# Clean Code Principles

## Meaningful Names
Use intention-revealing names for variables, functions, and classes.

BAD:
d = 5
def calc(x, y):
    return x + y

GOOD:
days_elapsed = 5
def calculate_total_price(unit_price, quantity):
    return unit_price * quantity

## Single Responsibility Principle
Every function should do one thing and do it well.

BAD:
def process_user(user):
    # validate
    if not user.email:
        raise ValueError("Email required")
    # save to database
    db.save(user)
    # send email
    send_welcome_email(user.email)

GOOD:
def validate_user(user):
    if not user.email:
        raise ValueError("Email required")

def save_user(user):
    db.save(user)

def notify_user(user):
    send_welcome_email(user.email)

## DRY - Don't Repeat Yourself
Extract repeated code into functions or classes.

## Function Length
Functions should be small — ideally less than 20 lines.
If a function does too much, split it into smaller functions.

## Comments
Good code is self-documenting. Comments should explain WHY, not WHAT.

BAD:
# increment i by 1
i += 1

GOOD:
# Offset by 1 because array is 1-indexed in legacy system
i += 1

## Error Handling
Handle errors explicitly. Never silently swallow exceptions.

## Consistent Abstraction Levels
Keep the abstraction level consistent within a function.

## Avoid Magic Numbers
Replace magic numbers with named constants.

BAD:
if user.age >= 18:
    allow_access()

GOOD:
MINIMUM_AGE = 18
if user.age >= MINIMUM_AGE:
    allow_access()

## Return Early
Use guard clauses to return early and reduce nesting.

BAD:
def process(data):
    if data is not None:
        if len(data) > 0:
            if validate(data):
                return transform(data)

GOOD:
def process(data):
    if data is None:
        return None
    if len(data) == 0:
        return []
    if not validate(data):
        raise ValueError("Invalid data")
    return transform(data)
