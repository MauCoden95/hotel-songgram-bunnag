---
trigger: always_on
description: Mandatory application security standards for the Next.js App Router application, including authentication, authorization, input validation, data protection, and secure server-side behavior.
---

# Security Rules

These rules are mandatory for every change that can affect application code, data, infrastructure, authentication, authorization, or user privacy. Apply them from the beginning of implementation, not only during security reviews.

## 1. Security-first principles

- Apply defense in depth, least privilege, secure defaults, and deny-by-default authorization.
- Treat all data received from a browser, API client, third-party service, database boundary, file upload, URL, cookie, or request header as untrusted until validated.
- Enforce security on the server. Client-side checks improve user experience but are never security controls.
- Prefer maintained framework and platform security features over custom security implementations.
- Do not invent security requirements, identity providers, role names, permission matrices, tenant models, or data-retention rules. Ask the user when a missing decision materially affects security.
- Never weaken or disable a security control to make a feature work. Explain the issue and propose a safe alternative.
- Use the OWASP Top 10 and OWASP Cheat Sheet Series as security baselines. Apply guidance appropriate to the actual technology and threat model.

## 2. Secrets and environment configuration

- Never hardcode passwords, API keys, tokens, private keys, database credentials, signing secrets, or other sensitive configuration in source code, tests, logs, documentation, or client-visible files.
- Keep server-only secrets in environment variables or the deployment platform's secret manager.
- Never prefix a secret with `NEXT_PUBLIC_`. Values with this prefix may be included in browser bundles.
- Keep `.env*` files containing real secrets out of version control. Maintain `.env.example` with variable names and safe placeholder values only.
- Validate required environment variables at server startup or through a centralized server-only configuration module. Fail safely when required configuration is missing.
- Do not expose environment configuration through API responses, page props, error messages, source maps, or logs.
- If a secret is accidentally exposed, do not merely delete it from the current file: report the exposure and recommend immediate revocation/rotation and removal from affected history or artifacts.
- Never copy production secrets into local development, test fixtures, prompts, or generated documentation.

## 3. Authentication and session management

- Authentication answers who the user is; authorization answers what that user may do. Keep these concerns separate.
- Do not implement a custom authentication protocol, cryptographic primitive, password-hashing algorithm, token format, or session system.
- Do not select or install an authentication provider without an explicit project decision. Ask the user to choose or approve the approach before implementing authentication.
- Use a maintained authentication library or identity provider and follow its current official Next.js integration guidance.
- Verify sessions and identity on the server for every protected operation.
- Use secure cookie settings appropriate to the deployment: `HttpOnly`, `Secure` in production, an appropriate `SameSite` policy, narrow path/domain scope, and sensible expiration.
- Support session invalidation and rotation according to the selected authentication solution. Revoke sessions after logout and relevant credential or privilege changes where supported.
- Do not store session identifiers, access tokens, refresh tokens, or credentials in `localStorage` or `sessionStorage`.
- Never store plaintext passwords. If password authentication is selected, use a maintained password-hashing implementation with appropriate parameters.
- Apply rate limiting and abuse protection to login, registration, password reset, verification, and other sensitive flows where the deployment architecture supports it.
- Avoid account enumeration in authentication, registration, and password-recovery responses.
- Use generic, safe authentication failure messages while retaining useful server-side diagnostics without sensitive data.
- Do not log passwords, one-time codes, recovery codes, cookies, authorization headers, session IDs, or tokens.

## 4. Authorization, roles, permissions, and resource ownership

This application supports users with different roles and permissions. Authorization must be checked on the server at the point where protected data is read or a protected action is performed.

- Use deny-by-default: if identity, permission, ownership, or policy cannot be verified, deny the operation.
- Never trust user IDs, role names, permission lists, tenant IDs, ownership claims, or account status supplied by the client.
- Derive the current identity from a verified server-side session or trusted authentication context.
- Check authorization in every Server Action, Route Handler, server-side service, and data-access path that exposes or changes protected information.
- Do not rely on hiding navigation items, disabling buttons, client-side route guards, layout checks, or Proxy/middleware redirects as the actual authorization boundary.
- Check access to the specific resource, not only the user's general role. Prevent insecure direct object references (IDOR).
- Prevent privilege escalation, horizontal access between users, and cross-tenant data access.
- For updates and deletes, verify that the authenticated user is permitted to perform the operation on the exact target record.
- Apply field-level authorization where different roles may see or modify different fields.
- Avoid mass assignment: explicitly select permitted fields rather than passing arbitrary request objects directly into database update operations.
- Do not invent roles or permissions. Before implementing RBAC, obtain the role definitions, permission matrix, protected resources, and any organization/tenant boundaries from the user.
- Centralize reusable policy checks where appropriate, but keep authorization explicit at sensitive boundaries and avoid abstractions that obscure what is being checked.
- Ensure list, search, export, reporting, and bulk operations apply the same access policies as individual record operations.

## 5. Next.js App Router security boundaries

- Prefer Server Components for server-side data access and rendering when appropriate.
- Use `import 'server-only'` in modules containing secrets, database clients, privileged service code, or other server-only functionality.
- Never import server-only modules into Client Components or modules that can enter the client bundle.
- Treat every Server Action as a remotely invocable entry point. Authenticate, authorize, validate inputs, and handle errors inside the action itself.
- Treat every Route Handler as a public HTTP endpoint unless it is explicitly protected. Authenticate, authorize, validate, rate-limit where appropriate, and return safe responses.
- Do not assume that a Server Action is protected merely because it is imported or called from a protected page.
- Do not assume that Proxy or middleware is sufficient authorization. It may perform early redirects or coarse filtering, but sensitive data access and mutations must re-check permissions on the server.
- Do not expose privileged server functions through client props, serialized data, or public endpoints.
- Avoid returning entire database records or internal objects to the client. Return only the fields the caller is allowed to receive.
- Configure caching deliberately. Never cache personalized, session-dependent, or authorization-sensitive data in a shared cache where it could be served to another user.
- Verify the installed Next.js version's current behavior for Server Actions, Route Handlers, caching, cookies, headers, and request interception. Do not rely on assumptions from older versions.

## 6. Input validation and data handling

- Validate all untrusted input on the server, including route parameters, query parameters, request bodies, form data, headers, cookies, uploaded files, and third-party API responses.
- Use runtime schemas for external input. TypeScript types alone do not validate runtime data.
- Use an established validation library if one is already installed or explicitly approved. Do not add a dependency without a clear need.
- Enforce length limits, numeric ranges, allowed values, formats, and business constraints.
- Normalize input only when normalization is appropriate for the field. Do not silently alter values in ways that change their meaning.
- Reject unexpected fields where appropriate, especially for privileged mutations.
- Treat data loaded from the database as untrusted when it originated from users or external systems.
- Avoid returning internal identifiers or personal data unless required and authorized.
- Minimize collection, retention, and exposure of personal data. Do not invent retention periods; ask the user when they are required.

## 7. Injection, XSS, and unsafe rendering

- Use parameterized queries or safe ORM/query-builder APIs. Never concatenate untrusted input into SQL, shell commands, or query expressions.
- Never pass untrusted input to `eval`, `Function`, dynamic code execution, or shell execution.
- Avoid `dangerouslySetInnerHTML`. If rich HTML is an explicit requirement, use a maintained sanitizer with a restrictive allowlist and review the complete data flow.
- Do not assume React escaping makes every context safe. Validate and safely handle URLs, CSS values, HTML, SVG, and other context-specific data.
- Validate redirect destinations against an explicit allowlist or safe same-origin policy to prevent open redirects.
- Do not construct filesystem paths from untrusted input without strict validation and safe path handling.
- Prevent SSRF: do not fetch arbitrary user-provided URLs from the server. If URL fetching is a requirement, restrict protocols, hosts, resolved IP ranges, redirects, response size, and timeouts; block loopback, private, link-local, and metadata-service addresses.
- Do not render secrets or sensitive personal data into HTML, metadata, client state, or browser-accessible JSON.

## 8. CSRF, CORS, and HTTP security

- Review CSRF protections for every state-changing operation, especially cookie-authenticated endpoints and custom Route Handlers.
- Use the protections provided by the selected framework and authentication solution correctly; do not assume they cover every custom endpoint or integration.
- Do not perform state-changing actions through GET requests.
- Configure CORS only when cross-origin access is required. Allow only the required origins, methods, and headers.
- Never combine wildcard origins with credentialed cross-origin requests.
- Set appropriate security headers, including a considered Content Security Policy, `X-Content-Type-Options`, `Referrer-Policy`, and frame protections such as `frame-ancestors` or the appropriate equivalent.
- Configure HSTS only for HTTPS deployments and understand its scope and preload implications before enabling preload.
- Avoid broad CSP allowances such as `unsafe-eval` or `unsafe-inline` unless a documented technical requirement exists and safer alternatives have been evaluated.
- Return correct HTTP status codes without leaking sensitive implementation details.

## 9. File uploads and downloads

- Treat uploaded files as hostile.
- Enforce file size limits, allowed extensions, content-type checks, and file signature/content validation as appropriate. Do not trust the filename or browser-supplied MIME type alone.
- Generate safe server-side filenames. Do not use user-supplied paths as storage paths.
- Store uploads outside executable application paths and prevent uploaded content from being executed.
- Restrict access to private files with server-side authorization checks.
- Prevent path traversal and unsafe archive extraction.
- Apply malware scanning or content inspection when required by the application's risk and deployment environment. Do not claim scanning exists unless implemented.
- Use safe `Content-Disposition` and content-type behavior for downloads.

## 10. Database and backend security

- Use least-privilege database credentials. Application runtime credentials should not have administrative privileges unless absolutely necessary.
- Never expose database credentials or direct database connectivity to the browser.
- Use parameterized operations and safe transaction handling.
- Enforce authorization before returning or mutating records. Do not rely only on frontend filtering.
- Scope queries by the authenticated user's permitted resources and tenant/organization context where applicable.
- Avoid N+1 query patterns, but never remove access-control filters for performance.
- Do not run destructive migrations, delete production data, or change access policies without explicit approval.
- Do not choose a database, ORM, hosting provider, or data-isolation strategy without user approval.

## 11. Rate limiting and abuse prevention

- Identify sensitive or expensive operations, including authentication, password recovery, search, exports, uploads, invitations, and public mutation endpoints.
- Apply rate limits and request-size limits appropriate to the operation and deployment environment.
- Use a shared/distributed rate-limit mechanism when the application runs across multiple instances; do not assume in-memory limits are sufficient in production.
- Consider quotas, pagination limits, concurrency limits, timeouts, and abuse monitoring for expensive operations.
- Do not implement fake rate limiting that can be bypassed by changing instances or process restarts.
- Do not add a rate-limiting vendor or infrastructure dependency without approval; explain the deployment constraints and request a decision when needed.

## 12. Dependencies and supply-chain security

- Prefer maintained packages with active support and a clear purpose.
- Avoid unnecessary dependencies, abandoned packages, and packages with known critical vulnerabilities.
- Review package advisories and release notes before material dependency upgrades.
- Keep the package manager lockfile consistent and committed.
- Do not install packages from untrusted sources or execute remote install scripts without review.
- Do not run dependency upgrades as an unrelated part of a feature.
- Do not claim a dependency audit passed unless the relevant command was actually run.

## 13. Logging, errors, and privacy

- Never expose stack traces, SQL statements, filesystem paths, secrets, tokens, or internal service details in client-facing errors.
- Never log passwords, session tokens, cookies, authorization headers, private keys, recovery codes, or payment credentials.
- Minimize personal data in logs. Use opaque correlation/request identifiers where useful.
- Record security-relevant events when appropriate, such as repeated authentication failures, denied privileged actions, role changes, and suspicious access patterns.
- Protect logs and diagnostic endpoints from unauthorized access.
- Do not silently swallow security-related errors. Fail closed when authorization or security verification fails.
- Separate safe user-facing messages from detailed server-side diagnostics.

## 14. Security review checklist for every relevant change

Before completing a task that touches data, identity, permissions, APIs, files, or sensitive UI, verify the applicable items:

- [ ] All untrusted inputs are validated on the server.
- [ ] Authentication is verified server-side where required.
- [ ] Authorization is checked at the data/action boundary.
- [ ] Resource ownership and tenant boundaries are enforced where applicable.
- [ ] Client-supplied identity, role, and permission claims are not trusted.
- [ ] No secrets or sensitive data enter client bundles, responses, or logs.
- [ ] Database operations are parameterized and access-scoped.
- [ ] Errors are safe and do not disclose internals.
- [ ] CSRF, CORS, redirects, and security headers have been considered where applicable.
- [ ] Caching cannot leak one user's data to another.
- [ ] Uploads, external URLs, and third-party responses are handled as untrusted where applicable.
- [ ] Relevant lint, type, build, and targeted security checks were run when available.

## 15. Required agent behavior

- Inspect the affected code and current project dependencies before changing security-sensitive behavior.
- Explain material security trade-offs in plain language.
- Ask before choosing an authentication provider, database, authorization model, tenant-isolation strategy, secrets manager, rate-limit service, or file-storage provider when not already decided.
- Ask for missing role and permission requirements rather than inventing them.
- Do not disable security checks, weaken types, bypass validation, or add broad allowlists to make implementation easier.
- Do not claim a feature is secure, compliant, penetration-tested, or production-ready without evidence.
- Report security assumptions, checks actually performed, unresolved risks, and any required deployment configuration.
- If a security issue is discovered, prioritize containment and explain its impact and remediation. Do not conceal it or silently make a risky workaround.
