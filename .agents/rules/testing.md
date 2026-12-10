
---
trigger: always_on
description: Testing and code quality standards for the Next.js App Router application, including ESLint, TypeScript, automated tests, regression prevention, and validation workflows.
---

# Testing and Code Quality Rules

## 1. Core principles

Apply these rules whenever creating, modifying, or reviewing application code.

The goal is to maintain a reliable application through consistent validation and appropriate automated testing.

Follow these principles:

- **Correctness:** verify that features behave as expected.
- **Regression prevention:** ensure new changes do not break existing functionality.
- **Type safety:** use TypeScript to detect errors before runtime.
- **Consistency:** follow the project's linting and formatting conventions.
- **Maintainability:** write tests that are easy to understand and maintain.
- **Practicality:** prioritize meaningful tests over unnecessary test quantity.
- **Automation:** use repeatable checks whenever possible.

Testing should provide confidence in the application without introducing unnecessary complexity.

## 2. Baseline quality requirements

The project must maintain:

- TypeScript with `strict: true`.
- ESLint configured for the project's Next.js and React versions.
- Consistent code formatting according to the project's established tooling.
- Automated tests for critical business logic and application behavior.
- A repeatable validation process before considering changes complete.

Do not disable linting rules, weaken TypeScript settings, or skip checks simply to make code pass.

If a rule produces a legitimate false positive, investigate the cause before changing its configuration.

## 3. TypeScript validation

TypeScript validation is mandatory.

- Run the project's TypeScript check after meaningful code changes.
- Ensure the application compiles without type errors.
- Avoid `any` unless there is a documented and justified exceptional case.
- Use `unknown` for untrusted values and narrow them safely.
- Avoid unnecessary type assertions.
- Define explicit types for public interfaces and component props.
- Keep types consistent with validation schemas and application contracts.
- Avoid weakening `strict` compiler options.
- Do not suppress errors with `@ts-ignore` without a strong justification.
- Prefer `@ts-expect-error` when a deliberate exception must be documented and verified.

Use the existing project script when available.

A typical validation command is:

```bash
npx tsc --noEmit
```

Do not assume this is the correct command if the project defines a different script.

## 4. ESLint validation

ESLint must be used to detect code quality problems and enforce project conventions.

- Follow the existing ESLint configuration.
- Run lint checks after meaningful changes.
- Resolve errors before considering the task complete.
- Review warnings rather than ignoring them automatically.
- Avoid disabling rules at file or project level without justification.
- Do not introduce broad ESLint exceptions to accommodate poor implementation.
- Keep React and Next.js linting conventions consistent with the installed versions.
- Remove unused imports, variables, and unreachable code.
- Avoid suppressing warnings when the underlying issue can be fixed.

Use the project's existing lint command.

A typical command is:

```bash
npm run lint
```

Do not create duplicate lint configurations or replace existing tooling without a concrete reason.

## 5. Automated testing strategy

Use a pragmatic testing strategy based on application complexity.

Prioritize the following test categories:

### Unit tests

Use unit tests for isolated logic that can be verified independently.

Examples:

- Business calculations.
- Data transformation functions.
- Validation and normalization.
- Permission and policy decisions.
- Utility functions.
- State transformation logic.
- Formatting functions.

Unit tests should:

- Verify observable behavior.
- Cover normal and relevant edge cases.
- Be independent of execution order.
- Avoid unnecessary external dependencies.
- Avoid testing implementation details.

### Integration tests

Use integration tests when multiple modules or infrastructure boundaries must work together.

Examples:

- Service and repository interactions.
- Database operations.
- Authentication and authorization flows.
- Server Actions.
- Route Handlers.
- Validation and persistence workflows.

Integration tests should verify that the relevant components work together correctly.

Use isolated test data and avoid depending on production services.

### End-to-end tests

Introduce end-to-end tests when critical user journeys justify the additional setup.

Examples:

- User registration and login.
- Role-based navigation.
- Important CRUD operations.
- Form submission.
- Critical business workflows.

Do not introduce a large E2E suite before the application has meaningful user journeys to protect.

## 6. Test prioritization

When adding tests, prioritize:

1. Critical business rules.
2. Authentication and authorization behavior.
3. Input validation and error handling.
4. Data persistence and important integrations.
5. Core user journeys.
6. Reusable components with meaningful interaction logic.
7. Utility functions and edge cases.

Do not prioritize tests based only on the number of files or lines of code.

A small function that controls permissions may deserve more testing than a large presentational component.

## 7. Test quality standards

Tests must be readable, deterministic, and meaningful.

- Use descriptive test names.
- Follow the Arrange, Act, Assert pattern when appropriate.
- Test behavior rather than private implementation details.
- Keep each test focused on a clear expectation.
- Avoid unnecessary test duplication.
- Avoid arbitrary delays and timing-dependent assertions.
- Avoid tests that depend on execution order.
- Reset or isolate mutable state between tests.
- Use mocks only when they provide a meaningful boundary.
- Avoid mocking every internal function.
- Do not make tests pass by weakening assertions.
- Ensure test failures communicate what went wrong.

Prefer explicit expectations over vague assertions.

Example:

```typescript
describe("calculateTotal", () => {
  it("applies the discount to the original amount", () => {
    const result = calculateTotal(100, 20);

    expect(result).toBe(80);
  });
});
```

## 8. React and component testing

Test components when they contain meaningful behavior or interaction.

Examples:

- Form validation and submission.
- Conditional rendering.
- User interactions.
- Loading and error states.
- Accessible interaction behavior.
- State transitions.
- Important navigation behavior.

Guidelines:

- Test components from the user's perspective.
- Prefer accessible queries such as role, label, and visible text.
- Avoid testing internal state directly.
- Avoid relying on CSS classes or implementation-specific selectors.
- Test keyboard interaction when relevant.
- Verify that interactive controls behave correctly.
- Ensure error messages and feedback are presented appropriately.

Do not create tests for every purely presentational component when they provide little value.

## 9. Next.js-specific testing

Consider the App Router architecture when designing tests.

- Keep business logic independently testable outside page components.
- Test Route Handlers at the HTTP boundary.
- Test Server Actions as application entry points.
- Verify input validation and expected error responses.
- Test authorization independently of frontend visibility.
- Test loading, empty, and error behavior where relevant.
- Avoid unnecessary coupling between tests and Next.js internal implementation details.
- Use the testing approach supported by the installed Next.js and React versions.

Do not assume that every Server Component can be tested with the same approach as a regular client-side React component.

Choose tools that are compatible with the actual project configuration.

## 10. Authentication and authorization testing

Security-sensitive behavior requires particular attention.

Test cases should include, where applicable:

- Unauthenticated users cannot access protected operations.
- Authenticated users cannot access resources they do not own.
- Users cannot perform actions outside their assigned permissions.
- Administrative operations require the appropriate privileges.
- Invalid or expired sessions are handled correctly.
- Client-side visibility does not determine actual authorization.
- Server Actions enforce authorization independently.
- Route Handlers enforce authorization independently.
- Direct requests cannot bypass frontend restrictions.

Test both allowed and denied scenarios.

Never use real production credentials, sessions, or personal data in automated tests.

Detailed security requirements are defined in `security.md`.

## 11. Validation and edge cases

For important application logic, test relevant edge cases.

Examples:

- Empty input.
- Missing required fields.
- Invalid input types.
- Boundary values.
- Unexpected external responses.
- Duplicate submissions.
- Resource not found.
- Unauthorized operations.
- Network failures.
- Database failures.
- Unexpected null or undefined values.

Do not write excessive tests for hypothetical scenarios that cannot occur under the application's defined contracts.

Focus on realistic failure modes.

## 12. Test data and environment isolation

- Use dedicated test data.
- Avoid depending on production databases or services.
- Keep test environment variables separate from production configuration.
- Never commit real credentials or secrets.
- Clean up test data when required.
- Make tests repeatable.
- Avoid shared mutable state between unrelated tests.
- Use deterministic fixtures and factories where appropriate.
- Do not rely on external services being available unless the test is explicitly designed as an integration test.

If a test requires a database, use an isolated test database or an approved testing environment.

Do not invent a database provider or infrastructure choice.

## 13. Testing tools and dependencies

Before installing a testing library:

1. Inspect existing dependencies.
2. Check compatibility with the installed Next.js, React, and TypeScript versions.
3. Determine which testing level is actually needed.
4. Prefer established tools that fit the existing architecture.
5. Avoid installing overlapping testing libraries.

Possible tools, depending on project requirements:

- **Vitest:** unit and integration testing.
- **Jest:** unit and integration testing.
- **React Testing Library:** component behavior testing.
- **Playwright:** end-to-end browser testing.
- **MSW:** controlled HTTP request mocking.

These are options, not mandatory dependencies.

Do not install all of them automatically.

If no testing framework has been selected, ask before introducing a dependency that materially changes the project's setup.

## 14. Continuous validation workflow

Before completing a meaningful change, execute the relevant checks.

Recommended validation order:

1. TypeScript validation.
2. ESLint validation.
3. Relevant automated tests.
4. Production build when the change affects routing, configuration, rendering, dependencies, or build behavior.

Typical commands may include:

```bash
npm run lint
npx tsc --noEmit
npm run test
npm run build
```

Only execute commands that exist in the project's package scripts or are supported by its configured tooling.

Do not claim that a check passed unless it was actually executed and completed successfully.

If a check cannot be executed, report the limitation clearly.

## 15. Agent workflow when modifying code

Before implementing a change:

1. Inspect the existing code and tests.
2. Identify the behavior being changed.
3. Determine which existing tests may be affected.
4. Identify critical edge cases.
5. Decide whether unit, integration, or end-to-end tests provide the most value.

While implementing:

1. Keep the code testable.
2. Avoid unnecessary coupling.
3. Add or update tests for meaningful behavior changes.
4. Keep test data isolated.
5. Avoid weakening existing assertions.

Before finishing:

1. Run relevant tests.
2. Run ESLint.
3. Run TypeScript validation.
4. Run the production build when appropriate.
5. Review failures and warnings.
6. Report which checks were executed and their results.

Do not modify unrelated tests simply to make the suite pass.

## 16. Definition of done

A change is complete only when:

- The implementation satisfies the requested behavior.
- TypeScript validation passes.
- ESLint validation passes.
- Relevant automated tests pass.
- Critical business logic has appropriate test coverage.
- Security-sensitive behavior has been verified where applicable.
- No existing tests have been weakened to hide regressions.
- No production credentials or sensitive data are present in test files.
- The production build succeeds when required.
- Any checks that could not be executed are explicitly reported.

