# Python Security Best Practices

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
