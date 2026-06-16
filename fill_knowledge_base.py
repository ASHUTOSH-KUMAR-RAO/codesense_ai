
import os

files = {
"pep8_style_guide.md": """# PEP 8 Style Guide for Python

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
""",

"common_python_antipatterns.md": """# Common Python Anti-patterns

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
""",

"python_security_best_practices.md": """# Python Security Best Practices

## SQL Injection Prevention
Never concatenate user input directly into SQL queries.

BAD:
query = "SELECT * FROM users WHERE name = '" + username + "'"
cursor.execute(query)

GOOD:
query = "SELECT * FROM users WHERE name = %s"
cursor.execute(query, (username,))

## Hardcoded Secrets
Never hardcode passwords, API keys, or secrets in source code.

BAD:
API_KEY = "sk-1234567890abcdef"
DATABASE_PASSWORD = "mypassword123"

GOOD:
import os
API_KEY = os.environ.get("API_KEY")
DATABASE_PASSWORD = os.environ.get("DATABASE_PASSWORD")

## Insecure Deserialization
Never unpickle data from untrusted sources.

BAD:
import pickle
data = pickle.loads(user_input)

GOOD:
import json
data = json.loads(user_input)

## Path Traversal
Always validate and sanitize file paths from user input.

BAD:
filename = request.args.get('file')
with open(filename) as f:
    return f.read()

GOOD:
import os
filename = os.path.basename(request.args.get('file'))
safe_path = os.path.join(SAFE_DIRECTORY, filename)
if os.path.commonpath([safe_path, SAFE_DIRECTORY]) == SAFE_DIRECTORY:
    with open(safe_path) as f:
        return f.read()

## Insecure Random Number Generation
Use secrets module for security-sensitive random numbers.

BAD:
import random
token = random.randint(0, 1000000)

GOOD:
import secrets
token = secrets.token_hex(32)

## Command Injection
Never pass user input directly to shell commands.

BAD:
import os
os.system("ls " + user_input)

GOOD:
import subprocess
subprocess.run(["ls", user_input], capture_output=True)

## Weak Hashing Algorithms
Never use MD5 or SHA1 for passwords. Use bcrypt or argon2.

BAD:
import hashlib
password_hash = hashlib.md5(password.encode()).hexdigest()

GOOD:
import bcrypt
password_hash = bcrypt.hashpw(password.encode(), bcrypt.gensalt())
""",

"clean_code_principles.md": """# Clean Code Principles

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
""",

"general_security_guidelines.md": """# General Security Guidelines

## Input Validation
Always validate and sanitize all user inputs before processing.
Use whitelist validation (allow only known good) rather than blacklist.
Validate data type, length, format, and range.

## Authentication
Use strong password hashing algorithms (bcrypt, argon2).
Implement multi-factor authentication for sensitive operations.
Use secure session management with proper expiration.
Never store plaintext passwords.

## Authorization
Implement principle of least privilege.
Always check authorization before accessing resources.
Use role-based access control (RBAC).

## Data Protection
Encrypt sensitive data at rest and in transit.
Use HTTPS/TLS for all communications.
Never log sensitive information like passwords or tokens.

## Dependency Management
Keep all dependencies up to date.
Regularly audit dependencies for known vulnerabilities.
Use dependency scanning tools in CI/CD pipeline.

## Error Handling
Never expose stack traces or internal errors to users.
Log errors server-side with appropriate detail.
Return generic error messages to clients.

## Rate Limiting
Implement rate limiting on all public APIs.
Use exponential backoff for retry logic.
Protect against brute force attacks.

## CORS Configuration
Configure CORS strictly to only allow trusted origins.
Never use wildcard (*) in production CORS settings.

## Security Headers
Always set security headers:
- X-Content-Type-Options: nosniff
- X-Frame-Options: DENY
- Content-Security-Policy
- Strict-Transport-Security
""",

"python_performance_guide.md": """# Python Performance Guide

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
""",

"javascript_best_practices.md": """# JavaScript Best Practices

## Use const and let Instead of var
Prefer const for values that won't be reassigned, let otherwise. Never use var.

BAD:
var x = 5;

GOOD:
const MAX_SIZE = 100;
let counter = 0;

## Use Strict Equality
Always use === and !== instead of == and !=.

## Handle Promises and Async/Await
Always handle promise rejections. Use async/await for cleaner code.

BAD:
fetch(url).then(res => res.json()).then(data => console.log(data))

GOOD:
async function fetchData(url) {
    try {
        const res = await fetch(url);
        const data = await res.json();
        return data;
    } catch (error) {
        console.error('Fetch failed:', error);
        throw error;
    }
}

## Avoid Mutating Function Parameters
Don't mutate objects passed as function parameters.

## Use Destructuring
Use destructuring for cleaner code.

GOOD:
const { name, age } = user;
const [first, ...rest] = array;

## Error Handling
Always handle errors in async functions and promise chains.

## Avoid Global Variables
Use modules and closures to avoid polluting global scope.

## Use Template Literals
Use template literals instead of string concatenation.

BAD:
const message = 'Hello, ' + name + '!';

GOOD:
const message = `Hello, ${name}!`;
""",

"typescript_guidelines.md": """# TypeScript Guidelines

## Always Define Types
Always define explicit types for function parameters and return values.

BAD:
function add(a, b) {
    return a + b;
}

GOOD:
function add(a: number, b: number): number {
    return a + b;
}

## Avoid Using any Type
Using any defeats the purpose of TypeScript. Use unknown or proper types instead.

BAD:
function process(data: any): any {
    return data;
}

GOOD:
function process(data: unknown): string {
    if (typeof data === 'string') {
        return data.toUpperCase();
    }
    throw new Error('Expected string');
}

## Use Interface for Object Types
Use interfaces for object type definitions.

interface User {
    id: number;
    name: string;
    email: string;
    createdAt: Date;
}

## Use Enums for Constants
Use enums for related constants.

enum Status {
    Active = 'ACTIVE',
    Inactive = 'INACTIVE',
    Pending = 'PENDING'
}

## Optional Chaining and Nullish Coalescing
Use optional chaining (?.) and nullish coalescing (??) operators.

const name = user?.profile?.name ?? 'Anonymous';

## Readonly Properties
Use readonly for properties that should not be mutated.

interface Config {
    readonly apiUrl: string;
    readonly timeout: number;
}

## Generic Types
Use generics for reusable type-safe functions.

function getFirst<T>(array: T[]): T | undefined {
    return array[0];
}
""",

"java_best_practices.md": """# Java Best Practices

## Follow SOLID Principles
- Single Responsibility Principle
- Open/Closed Principle
- Liskov Substitution Principle
- Interface Segregation Principle
- Dependency Inversion Principle

## Use StringBuilder for String Concatenation
Use StringBuilder instead of + operator in loops.

BAD:
String result = "";
for (String s : strings) {
    result += s;
}

GOOD:
StringBuilder sb = new StringBuilder();
for (String s : strings) {
    sb.append(s);
}
String result = sb.toString();

## Always Close Resources
Use try-with-resources for AutoCloseable resources.

GOOD:
try (BufferedReader br = new BufferedReader(new FileReader(file))) {
    return br.readLine();
}

## Proper Exception Handling
Catch specific exceptions, not generic Exception.
Never swallow exceptions silently.

## Use Optional
Use Optional instead of returning null.

public Optional<User> findUser(String id) {
    return Optional.ofNullable(userMap.get(id));
}

## Immutability
Prefer immutable objects. Use final keyword liberally.

## Null Checks
Always check for null before dereferencing objects.
Use Objects.requireNonNull() for parameter validation.
""",

"go_best_practices.md": """# Go Best Practices

## Error Handling
Always handle errors explicitly. Never ignore error returns.

BAD:
result, _ := doSomething()

GOOD:
result, err := doSomething()
if err != nil {
    return fmt.Errorf("doSomething failed: %w", err)
}

## Use defer for Cleanup
Use defer for resource cleanup to ensure it always runs.

func readFile(path string) error {
    f, err := os.Open(path)
    if err != nil {
        return err
    }
    defer f.Close()
    // process file
    return nil
}

## Goroutine Leaks
Always ensure goroutines can exit. Use context for cancellation.

## Interface Design
Keep interfaces small. Prefer many small interfaces over large ones.

type Reader interface {
    Read(p []byte) (n int, err error)
}

## Package Naming
Use short, lowercase package names. Avoid underscores.

## Avoid Global State
Use dependency injection instead of global variables.

## Struct Embedding
Use struct embedding for composition, not inheritance.

## Slices vs Arrays
Prefer slices over arrays for flexibility.

## Context Propagation
Always pass context as the first parameter to functions that do I/O.

func fetchUser(ctx context.Context, id string) (*User, error) {
    // use ctx for cancellation
}
""",

"rust_best_practices.md": """# Rust Best Practices

## Ownership and Borrowing
Understand ownership rules to avoid common pitfalls.
Prefer borrowing (&T) over moving when you don't need ownership.

## Error Handling with Result
Use Result<T, E> for operations that can fail.

BAD:
fn divide(a: f64, b: f64) -> f64 {
    a / b  // panics on divide by zero
}

GOOD:
fn divide(a: f64, b: f64) -> Result<f64, String> {
    if b == 0.0 {
        Err("Division by zero".to_string())
    } else {
        Ok(a / b)
    }
}

## Use the ? Operator
Use ? for clean error propagation.

fn read_config() -> Result<Config, io::Error> {
    let contents = fs::read_to_string("config.toml")?;
    // parse contents
    Ok(config)
}

## Avoid Unwrap in Production Code
Never use .unwrap() or .expect() in production code paths.

## Use Clippy
Run cargo clippy regularly to catch common mistakes.

## Prefer Iterators
Use iterator methods instead of explicit loops.

BAD:
let mut result = Vec::new();
for item in items {
    if item > 0 {
        result.push(item * 2);
    }
}

GOOD:
let result: Vec<_> = items.iter()
    .filter(|&&x| x > 0)
    .map(|&x| x * 2)
    .collect();

## Documentation
Document all public APIs with /// doc comments.

## Testing
Write unit tests in the same file using #[cfg(test)].
""",

"owasp_python_security.md": """# OWASP Security Guidelines for Python

## A01 - Broken Access Control
Implement proper access controls on every request.
Deny access by default.
Log access control failures.

## A02 - Cryptographic Failures
Use strong encryption algorithms (AES-256, RSA-2048+).
Never use weak algorithms like DES, MD5, SHA1 for security.
Encrypt sensitive data at rest and in transit.
Use secure key management.

## A03 - Injection
SQL Injection Prevention:
- Always use parameterized queries or prepared statements
- Use ORM frameworks like SQLAlchemy
- Validate and sanitize all inputs

Command Injection Prevention:
- Never pass user input to shell commands
- Use subprocess with list arguments, not shell=True

## A04 - Insecure Design
Use threat modeling during design phase.
Implement secure design patterns.
Use rate limiting and input validation.

## A05 - Security Misconfiguration
Use secure default configurations.
Remove unnecessary features and debug information.
Keep all components updated.
Set proper security headers.

## A07 - Identification and Authentication Failures
Implement strong password policies.
Use multi-factor authentication.
Implement secure session management.
Use secure password storage (bcrypt, argon2).

## A08 - Software and Data Integrity Failures
Verify integrity of downloaded packages.
Use digital signatures for code.
Review code and configuration changes.

## A09 - Security Logging and Monitoring
Log authentication events.
Log access control failures.
Monitor for suspicious activities.
Never log sensitive data.

## A10 - Server-Side Request Forgery
Validate and sanitize all URLs from user input.
Use allowlists for external resources.
Disable HTTP redirects when not needed.
"""
}

knowledge_base_dir = r"backend\knowledge_base"

for filename, content in files.items():
    filepath = os.path.join(knowledge_base_dir, filename)
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"✅ Written: {filename}")

print("\n🎉 All knowledge base files filled!")
