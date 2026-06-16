# OWASP Security Guidelines for Python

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
