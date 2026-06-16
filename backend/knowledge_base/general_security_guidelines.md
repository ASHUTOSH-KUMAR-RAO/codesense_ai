# General Security Guidelines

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
