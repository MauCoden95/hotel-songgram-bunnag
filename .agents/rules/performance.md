
---
trigger: always_on
description: Performance standards for Next.js App Router, React, rendering strategies, data fetching, caching, assets, bundle size, and Core Web Vitals.
---

# Performance Rules

## 1. Core principles

Apply these rules whenever creating, modifying, or reviewing application code.

The application must prioritize:

- Fast initial page loads.
- Responsive user interactions.
- Efficient rendering and data fetching.
- Minimal unnecessary JavaScript.
- Optimized images, fonts, and static assets.
- Predictable caching and data freshness.
- Stable layouts with minimal visual shifts.
- Good Core Web Vitals.
- Efficient backend operations.

Performance optimization must be balanced with readability, maintainability, accessibility, and correctness.

Do not introduce complex optimizations without evidence that they provide meaningful benefits.

## 2. Performance targets

Use Google's Core Web Vitals as the primary user-experience performance indicators.

Target the following values at the 75th percentile, where field data is available:

| Metric | Good target | What it measures |
|---|---:|---|
| LCP | ≤ 2.5 seconds | Loading performance |
| INP | ≤ 200 milliseconds | Interaction responsiveness |
| CLS | ≤ 0.1 | Visual stability |

Additional metrics to monitor:

- Time to First Byte (TTFB).
- First Contentful Paint (FCP).
- Total Blocking Time (TBT) in laboratory testing.
- JavaScript bundle size.
- Route transition performance.
- API response times.
- Database query latency.

Do not treat laboratory scores as a substitute for real-user performance data.

## 3. Next.js rendering strategy

Use Next.js rendering capabilities deliberately.

### Server Components by default

- Prefer React Server Components for pages and components that do not require client-side interactivity.
- Keep data fetching on the server when possible.
- Avoid sending unnecessary JavaScript to the browser.
- Do not use `'use client'` at the page or layout level without a clear reason.
- Keep interactive Client Components isolated.
- Pass only the minimum serializable data needed by Client Components.

### Client Components

- Use Client Components only for interactions, browser APIs, local state, effects, and client-only libraries.
- Avoid large Client Component trees.
- Do not move server-side business logic into the browser to simplify implementation.
- Avoid unnecessary hydration work.
- Do not duplicate server-rendered data in client state without a concrete requirement.

### Streaming and Suspense

- Use React Suspense when independent parts of a page can load separately.
- Stream content when doing so improves perceived loading performance.
- Avoid blocking an entire page because one non-critical section is slow.
- Provide meaningful loading fallbacks.
- Avoid excessive nested Suspense boundaries without a clear UX benefit.

### Static and dynamic rendering

- Prefer static rendering for content that does not need to change on every request.
- Use dynamic rendering only when the request genuinely depends on request-specific information.
- Avoid unnecessarily opting routes into dynamic rendering.
- Evaluate the impact of cookies, headers, authentication, and uncached data access on rendering behavior.
- Do not compromise correctness or data isolation to achieve static rendering.

## 4. Data fetching

- Fetch data from the closest appropriate server-side boundary.
- Avoid unnecessary client-side fetching when a Server Component can provide the required data.
- Avoid sequential requests when independent requests can run concurrently.
- Use `Promise.all` for independent asynchronous operations when appropriate.
- Avoid duplicate requests for the same data within a rendering flow.
- Select only the fields required by the current use case.
- Avoid fetching entire records by default.
- Avoid N+1 query patterns.
- Use pagination for large datasets.
- Use filtering and sorting on the server when the dataset is too large to process efficiently in the browser.
- Avoid loading large collections when only a small subset is needed.
- Handle slow external services with appropriate timeouts and failure behavior.
- Do not block critical rendering on non-essential data.

Example of concurrent requests:

```tsx
const [user, notifications] = await Promise.all([
  getUser(),
  getNotifications(),
]);
```

Do not use concurrency when operations depend on one another or when it could overload an external service.

## 5. Caching and revalidation

Caching must be intentional, predictable, and safe.

- Understand the caching behavior of the installed Next.js version before implementing caching.
- Use the supported Next.js caching and revalidation APIs for that version.
- Cache stable data when it provides a meaningful performance benefit.
- Define clear revalidation rules for data that changes.
- Avoid caching sensitive or user-specific data in shared caches.
- Never allow cached responses to expose one user's data to another user.
- Consider authentication, permissions, tenant boundaries, and data ownership before caching.
- Invalidate or revalidate affected data after mutations.
- Avoid unnecessary cache invalidation that causes repeated expensive requests.
- Do not assume that every fetch request is automatically cached.
- Do not introduce caching simply because it is available.

When caching is not clearly safe, prefer correctness and data isolation over cache performance.

## 6. Database and backend performance

- Keep database queries efficient and targeted.
- Select only the columns needed.
- Use appropriate indexes for frequently filtered, joined, or sorted fields.
- Avoid N+1 queries.
- Use transactions only when operations require atomicity.
- Avoid unnecessary sequential database operations.
- Use pagination or cursor-based pagination for large datasets where appropriate.
- Avoid loading entire tables into memory.
- Review query plans for expensive or frequently executed queries when tooling is available.
- Use connection pooling when appropriate for the selected database and deployment environment.
- Avoid opening unnecessary database connections.
- Cache expensive and stable computations only when invalidation can be handled safely.
- Use background processing for genuinely long-running tasks when the infrastructure supports it.

Do not add indexes, caches, queues, or background workers speculatively. Base infrastructure decisions on actual requirements and evidence.

## 7. JavaScript and bundle optimization

Minimize the amount of JavaScript sent to the browser.

- Prefer Server Components over Client Components when possible.
- Avoid importing large libraries for small isolated tasks.
- Use dynamic imports for large, non-critical client-side modules when appropriate.
- Avoid importing entire libraries when specific imports are available.
- Remove unused dependencies and dead code.
- Avoid duplicating libraries that provide the same capability.
- Keep third-party scripts to a minimum.
- Load non-critical scripts after the main content when appropriate.
- Use the supported Next.js Script component when managing external scripts.
- Analyze bundle size when introducing large dependencies or client-side features.
- Avoid unnecessary polyfills for browser capabilities already supported by the project's target browsers.

Do not use code splitting in ways that create excessive loading states or degrade the user experience.

## 8. Images and media

Use Next.js image optimization capabilities appropriately.

- Prefer `next/image` for application images when it provides optimization benefits.
- Define image dimensions or aspect ratios to reduce layout shifts.
- Use appropriate image formats and compression.
- Serve images at dimensions appropriate for their rendered size.
- Avoid unnecessarily large source images.
- Use responsive image sizing.
- Prioritize images that are critical to initial rendering.
- Lazy-load images that are below the fold when appropriate.
- Do not lazy-load the main image responsible for LCP.
- Provide meaningful alt text for informative images.
- Use decorative image semantics for purely decorative assets.
- Avoid using large background images when a more efficient image implementation is appropriate.
- Avoid loading media that is not visible or necessary.

For remote images, configure only trusted image sources in Next.js configuration.

## 9. Fonts and static assets

- Prefer `next/font` for font optimization.
- Avoid loading multiple font families or unnecessary font weights.
- Include only the character subsets and weights required by the application when supported.
- Avoid external font requests when local hosting is practical.
- Use appropriate font-display behavior.
- Preload only fonts that are genuinely critical.
- Keep SVGs and icons lightweight.
- Avoid oversized assets.
- Use caching headers appropriate for immutable static assets.
- Avoid duplicate copies of the same asset.

## 10. React rendering performance

- Avoid unnecessary component re-renders.
- Keep state as close as possible to the components that use it.
- Avoid storing derived values in state when they can be calculated from existing state.
- Avoid expensive computations during rendering.
- Use `useMemo` when an expensive calculation or referential stability requirement justifies it.
- Use `useCallback` when callback identity matters for memoized children or dependency behavior.
- Use `React.memo` only when profiling or component behavior justifies it.
- Avoid unstable object and function references when they cause measurable rendering problems.
- Use stable keys for list rendering.
- Avoid rendering very large lists without pagination or virtualization.
- Avoid unnecessary context providers that cause broad re-renders.
- Split large components when doing so reduces unnecessary rendering or improves responsibility boundaries.

Do not add memoization everywhere. It can increase complexity without improving performance.

## 11. Interaction responsiveness

- Keep event handlers lightweight.
- Avoid expensive synchronous work on the main thread.
- Use debouncing or throttling for high-frequency events when appropriate.
- Avoid triggering duplicate requests from repeated interactions.
- Provide immediate visual feedback for operations that take time.
- Use transitions for non-urgent updates when appropriate.
- Avoid blocking user interactions while unrelated data is loading.
- Use optimistic updates only when rollback and failure behavior are handled correctly.
- Avoid excessive animations and expensive layout or paint operations.
- Prefer CSS transitions and transforms for simple visual effects.

For search inputs, consider debouncing requests when querying on every keystroke would generate unnecessary traffic.

## 12. CSS and layout performance

- Prefer simple CSS layouts using Flexbox and Grid.
- Avoid unnecessarily complex selectors and deeply nested styling.
- Avoid repeated layout calculations caused by unnecessary DOM changes.
- Reserve space for images, videos, and dynamic content.
- Avoid layout shifts when loading fonts, images, and asynchronous components.
- Prefer transform and opacity for animations where appropriate.
- Avoid animating expensive layout properties unnecessarily.
- Avoid excessive DOM nesting.
- Do not use large numbers of unnecessary decorative elements.

## 13. Third-party scripts and integrations

- Review the performance impact of every third-party integration.
- Load non-critical scripts only when needed.
- Avoid loading analytics, chat widgets, maps, or advertising scripts on routes where they are not required.
- Use the appropriate Next.js integration mechanisms.
- Avoid blocking the main thread with third-party scripts.
- Monitor external services that affect critical user flows.
- Provide graceful behavior when external services are slow or unavailable.

## 14. Monitoring and measurement

Performance decisions should be based on evidence.

- Measure before and after significant optimizations.
- Use Lighthouse for laboratory analysis.
- Monitor Core Web Vitals when real-user monitoring is available.
- Use browser developer tools to inspect network requests and rendering behavior.
- Monitor API and database response times.
- Track bundle size when introducing significant dependencies.
- Investigate performance regressions rather than assuming they are harmless.
- Monitor production performance, not only local development behavior.
- Document meaningful performance trade-offs.

Do not optimize code based only on assumptions or aesthetic preferences.

## 15. Agent workflow for performance changes

Before optimizing:

1. Identify the actual performance problem.
2. Determine whether it affects rendering, JavaScript, network, database, assets, or external services.
3. Inspect existing implementation and framework behavior.
4. Measure the current baseline when possible.
5. Identify the smallest effective improvement.
6. Consider the impact on correctness, caching, security, and maintainability.
7. Compare results after the change.

When adding a feature:

1. Prefer Server Components by default.
2. Minimize client-side dependencies.
3. Fetch only the data required.
4. Avoid unnecessary sequential requests.
5. Optimize images and fonts.
6. Implement appropriate loading states.
7. Avoid layout shifts.
8. Check for unnecessary rendering work.
9. Consider the impact on Core Web Vitals.

Do not introduce infrastructure, caching layers, queues, or optimization libraries without a concrete requirement.

## 16. Definition of done

A performance-related change is complete only when:

- The rendering strategy is appropriate.
- Client-side JavaScript is limited to what the feature requires.
- Data fetching avoids unnecessary requests and sequential operations.
- Database queries are appropriately scoped.
- Caching behavior is intentional and safe.
- Images and fonts are optimized.
- Loading states do not create unnecessary layout shifts.
- Interactions remain responsive.
- No unnecessary dependencies were introduced.
- Performance improvements are measured when applicable.
- No regressions in functionality, accessibility, or security were introduced.
- ESLint and TypeScript checks pass.
