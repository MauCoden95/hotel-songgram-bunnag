
---
trigger: always_on
description: Architectural rules for organizing the Next.js App Router application, defining module boundaries, dependencies, server-side responsibilities, and maintainable feature structure.
---

# Architecture Rules

## 1. Purpose and governing principles

Apply these rules whenever creating, modifying, or reviewing application structure.

The goal is a codebase that is understandable, modular, testable, and easy to change without introducing unnecessary abstraction.

Use these principles:

- **Separation of concerns:** each module should have a clear responsibility.
- **High cohesion:** code that changes for the same reason should usually live together.
- **Low coupling:** features should depend on explicit, stable interfaces rather than internal implementation details.
- **KISS:** prefer the simplest design that satisfies current requirements.
- **DRY:** remove meaningful duplication, but do not create premature abstractions for superficially similar code.
- **SOLID:** apply the principles where they improve the design; do not force patterns into simple components or functions.
- **Explicit boundaries:** distinguish UI, application behavior, domain rules, infrastructure, and external interfaces.
- **Incremental design:** evolve the architecture as real complexity appears. Do not build speculative frameworks.

Do not introduce a layer, directory, interface, factory, provider, or design pattern without a concrete reason.

## 2. Technology and application conventions

- Use the latest stable Next.js release compatible with the project's supported runtime and dependencies.
- Use the **App Router** exclusively unless an explicit migration requirement says otherwise.
- Use TypeScript with `strict: true`; do not weaken compiler settings to accommodate poor design.
- Use Tailwind CSS for styling.
- Treat Next.js as both the frontend framework and the backend-for-frontend where appropriate.
- Prefer React Server Components. Add `'use client'` only to the smallest subtree that requires browser APIs, state, effects, or interactive event handling.
- Keep server-only code out of client dependency graphs. Use `server-only` where it helps enforce this boundary.
- Follow the existing package manager, scripts, aliases, and conventions. Do not switch tooling without approval.

## 3. Recommended project structure

Start with a structure that supports feature-oriented organization without excessive layers. Adapt names and directories to the actual product domain.

A reasonable starting point is:

```text
src/
  app/
    (public)/
    (auth)/
    (dashboard)/
    api/
    layout.tsx
    page.tsx
    globals.css

  features/
    <feature>/
      components/
      actions/
      services/
      schemas/
      types/
      index.ts

  components/
    ui/
    layout/
    shared/

  lib/
    config/
    constants/
    utils/

  server/
    auth/
    db/
    repositories/
    services/

  types/
```

This is a guide, not a mandatory directory tree. Create only directories that are needed.

### Directory responsibilities

- `app/`: route segments, layouts, loading and error boundaries, pages, metadata, and thin route-level composition. Keep business rules out of page files.
- `features/`: code belonging to a specific business capability. A feature owns its UI and application-specific behavior where practical.
- `components/ui/`: generic, domain-independent UI primitives.
- `components/layout/`: reusable application shell elements such as navigation, headers, and footers.
- `components/shared/`: cross-feature components that are not low-level UI primitives. Avoid turning this into a dumping ground.
- `lib/`: broadly reusable utilities and configuration that do not belong to one feature or require application-specific server orchestration.
- `server/`: server-only infrastructure and shared backend capabilities, such as database access, authentication integration, and cross-feature services.
- `types/`: only genuinely shared types. Prefer keeping feature-specific types beside the feature that owns them.

Do not create empty folders or placeholder modules merely to match this example.

## 4. Feature boundaries and dependency rules

Organize code around business capabilities when the application has multiple meaningful features.

- A feature should own its domain-specific components, schemas, types, and application logic.
- A feature may expose a small public API through its `index.ts` when other features need to consume it.
- Do not import another feature's private internal files. Depend on its public exports or a deliberately shared contract.
- Do not create circular dependencies between features.
- Shared modules must not import from feature modules. The dependency direction should remain predictable.
- Avoid broad `shared`, `common`, or `utils` modules containing unrelated code. Place code with the feature that owns it until reuse is real.
- When two features need the same concept, determine whether it is truly a shared domain concept or whether each feature has a distinct model with similar names.
- Keep cross-feature orchestration in an explicit application/service layer rather than hiding it inside UI components.

A useful default dependency direction is:

```text
app routes
    |
    v
feature UI and application entry points
    |
    v
feature services / use cases
    |
    v
domain rules and contracts
    |
    v
server infrastructure (database, external services)
```

The exact layers may be combined for small features. The dependency direction matters more than the number of folders.

## 5. App Router responsibilities

Keep route files focused on Next.js composition and HTTP/navigation concerns.

- `page.tsx` should compose the page and load the data it needs; it should not become a large business-logic module.
- `layout.tsx` should contain shared route layout and providers only when needed.
- Use route groups to organize layouts and navigation without changing URLs.
- Use dynamic route segments only when the URL represents a meaningful resource or parameter.
- Use `loading.tsx`, `error.tsx`, `not-found.tsx`, and `global-error.tsx` where they improve the user experience and error handling.
- Keep route-specific components close to their route when they are not reused elsewhere.
- Put reusable feature components in the owning feature, not in `app/`.
- Generate metadata with the supported Next.js metadata APIs. Avoid duplicating metadata logic across pages.
- Do not add API Route Handlers merely to call server-side code from another Server Component. Call the server-side service directly when no external HTTP boundary is required.
- Use Route Handlers for actual HTTP interfaces, integrations, webhooks, downloads, or clients that need an HTTP endpoint.

## 6. Server and client boundaries

Treat the server/client boundary as an architectural boundary, not just a rendering detail.

### Server by default

- Keep data access, secrets, authorization checks, and trusted business operations on the server.
- Prefer Server Components for rendering and data loading that do not require client interactivity.
- Do not move code to the browser simply to make data fetching or state management feel familiar.
- Do not pass secrets, database clients, privileged records, or server-only objects to client components.
- Pass only the minimum serializable data required by the client UI.

### Client components

- Use `'use client'` only when required for interaction, browser APIs, client-side state, or client-only libraries.
- Keep client components small and near the interactive behavior.
- Do not mark an entire page or layout as client-side just because one child needs interactivity.
- Avoid duplicating server-owned data in client state without a clear interaction requirement.
- Keep browser-specific logic in client components or dedicated client-only modules.

### Server-only modules

- Keep database clients, secret-bearing integrations, privileged services, and server environment access in server-only modules.
- Never import server-only modules from client components.
- Do not expose internal server modules through broad barrel exports that may accidentally enter client bundles.
- Clearly distinguish server and client utilities when both versions exist.

## 7. Application logic and domain rules

- Business rules must not be embedded in JSX, event handlers, or route configuration.
- Put meaningful business operations in named functions or use-case/service modules.
- Keep pure domain calculations independent of Next.js, React, HTTP, and database libraries where practical.
- Validate and normalize input at system boundaries before executing business operations.
- Represent important business concepts with explicit types rather than loosely related primitive values when this improves correctness.
- Avoid anemic layers that only forward arguments without adding validation, orchestration, policy, or meaningful abstraction.
- Do not create domain entities, aggregates, value objects, or repositories by default for simple CRUD features. Introduce them when the domain complexity justifies them.

A service should express an application capability, not simply mirror every database table.

## 8. Data access and persistence

- Centralize database client initialization and configuration.
- Keep persistence-specific queries and mapping out of UI components.
- Use repositories or data-access modules when they clarify query ownership, isolate persistence details, or support meaningful reuse.
- Do not create a repository interface for every table automatically.
- Avoid leaking ORM-specific types throughout the UI and domain when a stable application type is more appropriate.
- Select only the data required by the use case; avoid fetching entire records by default.
- Keep transaction boundaries explicit for operations that must succeed or fail together.
- Ensure authorization and ownership constraints are enforced in trusted server-side data access or service logic.
- Do not let client-provided identifiers alone determine which records a user may access.
- Avoid N+1 queries and repeated data fetching when the framework or data layer can safely consolidate the work.
- Be deliberate about caching, revalidation, and freshness. Do not cache user-specific or permission-sensitive data in a way that can leak it across users.

Database technology, schema strategy, ORM, tenancy model, and migration tooling must follow an explicit project decision. Do not invent or install them without approval.

## 9. Backend entry points and orchestration

Treat every externally invocable server entry point as a boundary.

- Server Actions are application entry points, not private functions. Validate their inputs and enforce authentication and authorization within the operation.
- Route Handlers must validate path parameters, query parameters, headers, and request bodies as applicable.
- Keep HTTP concerns (status codes, headers, request parsing) at the route boundary.
- Keep reusable business operations outside Route Handlers and Server Actions so they can be invoked consistently.
- Do not call a Route Handler from a Server Component just to reuse business logic.
- Do not rely on a UI guard, hidden button, Proxy, or middleware as the sole authorization control.
- Keep webhook verification and external integration protocols in dedicated server-side modules.
- Return deliberate, serializable results from server entry points. Do not expose stack traces, internal exception messages, or infrastructure details.

Detailed security requirements are defined in `security.md`. Follow that rule whenever security concerns overlap with architecture.

## 10. Types, schemas, and contracts

- Define feature-specific types close to the feature that owns them.
- Use shared types only for concepts that are genuinely shared across boundaries.
- Distinguish database/persistence models, validated input types, domain types, and UI view models when their responsibilities differ.
- Do not use one broad type for unrelated stages of data processing merely to reduce the number of declarations.
- Infer types from validation schemas where supported, rather than maintaining duplicate definitions manually.
- Avoid `any`. Use `unknown` at untrusted boundaries and narrow it through validation.
- Prefer discriminated unions for state and result types with distinct variants.
- Keep external API response types separate from internal application contracts; map external data into internal representations.
- Avoid exporting internal implementation types as part of a feature's public API.

## 11. Error handling and observability

- Establish consistent error-handling conventions across application services, Server Actions, and Route Handlers.
- Distinguish expected business outcomes (for example, validation failure or resource not found) from unexpected infrastructure or programming failures.
- Use typed results or well-defined application errors when callers need to handle expected failure cases.
- Let unexpected errors reach the appropriate Next.js error boundary or centralized server-side reporting mechanism.
- Do not silently swallow errors or return success-shaped fallback data after a failed operation.
- Do not duplicate error translation logic in every component.
- Keep logging and monitoring behind a small, consistent server-side interface when multiple parts of the application need it.
- Never log secrets, credentials, tokens, or unnecessary personal data.

## 12. Naming, files, and imports

- Use names that communicate responsibility and business intent.
- Prefer specific names such as `createInvoice`, `getCurrentUser`, or `calculateOrderTotal` over vague names such as `processData` or `handleThing`.
- Use consistent file naming conventions across the project; follow the existing convention once established.
- Keep modules focused. Split a file when it has multiple independent responsibilities or becomes difficult to navigate, not solely because it reaches an arbitrary line count.
- Avoid giant barrel files that obscure dependencies or create client/server boundary problems.
- Prefer the configured path alias for stable project imports; avoid deeply nested relative paths where an alias improves clarity.
- Do not add aliases for every folder or create multiple competing import styles.
- Remove dead code and obsolete abstractions when changing a feature, provided doing so does not remove behavior still in use.

## 13. Configuration and dependency management

- Keep environment-specific configuration centralized and validate required server environment variables at startup or at the relevant server boundary.
- Do not read environment variables throughout UI components or scatter configuration defaults across the codebase.
- Separate public configuration from secrets.
- Avoid adding dependencies for functionality that can be implemented clearly with existing platform capabilities.
- Before adding a dependency, consider maintenance status, security, bundle impact, compatibility, and whether the abstraction is worth the cost.
- Do not introduce a second library for a capability already handled by an established project dependency without a concrete reason.
- Do not silently change framework configuration, compiler settings, build scripts, or package manager conventions.

## 14. Testing and architectural quality

- Design important business logic so it can be tested without rendering the entire application.
- Keep pure functions and application services independently testable where practical.
- Mock external systems at boundaries rather than mocking every internal function.
- Avoid tests that assert private implementation details or directory structure.
- When changing a module boundary, update imports and tests consistently.
- Run the relevant lint and TypeScript checks after architectural changes.
- Add tests for behavior and critical integration boundaries according to `testing.md`.

## 15. Agent workflow for architectural changes

Before making a structural change:

1. Inspect the existing project structure and conventions.
2. Identify the feature or layer that owns the behavior.
3. Check whether an existing module already provides the required capability.
4. Choose the smallest change that preserves clear boundaries.
5. Confirm that the proposed dependency direction does not create cycles or server/client leaks.
6. Consider whether the change affects routing, data access, caching, authorization, or error handling.
7. Update affected imports, types, and tests.

When implementing a new feature:

1. Identify its route entry point and business capability.
2. Keep route composition in `app/`.
3. Place feature-specific UI and logic in the feature module.
4. Keep privileged operations and infrastructure on the server.
5. Reuse shared modules only when the responsibility is genuinely cross-feature.
6. Avoid introducing speculative layers or abstractions.

If a requirement is unclear and choosing an architecture would force a consequential product, data, authentication, tenancy, or infrastructure decision, ask before committing to that decision. Do not invent business rules or infrastructure choices.

## 16. Definition of done

An architectural change is complete only when:

- Responsibilities and module ownership are clear.
- Dependencies flow in a deliberate direction.
- No circular feature dependencies have been introduced.
- Server-only code cannot be imported by client components.
- Business logic is not unnecessarily coupled to UI or framework details.
- Data access and authorization remain on trusted server-side paths.
- Types and contracts are explicit and appropriately scoped.
- Error handling is consistent with the existing application conventions.
- Relevant lint and TypeScript checks pass.
- Tests are added or updated when behavior or boundaries require them.
- Documentation is updated when a new convention or important architectural decision is introduced.
