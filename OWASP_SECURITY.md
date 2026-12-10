# OWASP Top 10 Security Risk Assessment

**Project:** Wyatt's Portfolio 2.0  
**Developer:** Wyatt Dennison

## 1. Broken Access Control

**Risk:** Unauthorized users could create, modify, or delete portfolio projects or access private contact messages.

**Mitigation:** Administrator-only API routes use authentication middleware. Unauthenticated requests are rejected with HTTP 401 responses. Project creation, editing, deletion, and message retrieval require an authenticated administrator session.

## 2. Cryptographic Failures

**Risk:** Exposed credentials, passwords, or session information could compromise the application.

**Mitigation:** Administrator passwords are hashed using bcryptjs. Session cookies use HTTP-only and SameSite settings, with the Secure flag enabled in production. Production deployment must use HTTPS, and sensitive configuration is stored in environment variables.

## 3. Injection

**Risk:** Malicious input could manipulate database queries or application behavior.

**Mitigation:** Server-side validation checks submitted data types, lengths, and required fields. Mongoose models enforce schema restrictions. User-provided content is displayed using JavaScript `textContent` rather than inserting untrusted HTML.

## 4. Insecure Design

**Risk:** Missing security controls could allow abuse of administrative features or public forms.

**Mitigation:** Administrative functionality is separated from public functionality. Authentication, input validation, and login rate limiting are incorporated into the application design.

## 5. Security Misconfiguration

**Risk:** Incorrect server settings, exposed secrets, or insecure production configuration could expose application data.

**Mitigation:** Helmet provides HTTP security headers. `.env` is excluded from Git through `.gitignore`. Production deployment must configure HTTPS, secure cookies, and protected environment variables.

## 6. Vulnerable and Outdated Components

**Risk:** Outdated dependencies could contain known security vulnerabilities.

**Mitigation:** The application uses established Node.js packages. Dependencies should be reviewed and updated regularly, and `npm audit` should be used to identify known vulnerabilities.

## 7. Identification and Authentication Failures

**Risk:** Attackers could guess administrator credentials or exploit weak session handling.

**Mitigation:** Administrator passwords require a minimum length and are hashed with bcrypt. Login attempts are rate-limited. Sessions are regenerated after successful authentication and destroyed during logout.

## 8. Security Logging and Monitoring Failures

**Risk:** Suspicious activity or application errors could go unnoticed.

**Mitigation:** Server-side errors are logged during development. Production deployment should include appropriate monitoring and logging while avoiding passwords, session secrets, and private contact-message contents in logs.

## 9. Server-Side Request Forgery (SSRF)

**Risk:** Applications that retrieve external URLs based on user input can potentially be manipulated into accessing internal resources.

**Mitigation:** The application does not provide a feature that fetches arbitrary URLs submitted by visitors. Any future URL-fetching functionality should restrict destinations and validate requests.

## 10. Mishandling of Exceptional Conditions

**Risk:** Unexpected requests, database errors, or invalid input could cause application failures or expose sensitive information.

**Mitigation:** API routes validate input and return appropriate HTTP status codes and error messages. Database connection failures prevent the application from starting normally.

## Conclusion

Wyatt's Portfolio 2.0 incorporates several security controls, including administrator authentication, password hashing, session management, server-side validation, rate limiting, and security headers. Security remains an ongoing responsibility, particularly when configuring production hosting, HTTPS, monitoring, and dependency updates.