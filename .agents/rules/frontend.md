
---
trigger: always_on
description: Frontend development standards for React, Next.js App Router, TypeScript, Tailwind CSS, reusable components, responsive design, accessibility, and user experience.
---

# Frontend Development Rules

## 1. Core principles

Apply these rules whenever creating, modifying, or reviewing frontend code.

The frontend must be:

- **Reusable:** avoid unnecessary duplication through well-designed components.
- **Maintainable:** keep components focused and responsibilities clear.
- **Accessible:** follow WCAG 2.2 AA guidelines wherever applicable.
- **Responsive:** support mobile, tablet, laptop, and desktop screens.
- **Consistent:** use shared design tokens and reusable UI patterns.
- **Performant:** minimize unnecessary JavaScript, rendering work, and client-side dependencies.
- **Type-safe:** use TypeScript strictly and avoid unsafe type assertions.
- **User-centered:** prioritize usability, clarity, feedback, and predictable interactions.

Prefer simple, readable solutions over unnecessary abstractions.

Do not sacrifice accessibility, maintainability, or usability for visual effects.

## 2. React and Next.js conventions

- Use React Server Components by default.
- Use Client Components only when browser APIs, state, effects, event handlers, or client-side libraries are required.
- Add `'use client'` at the smallest possible component boundary.
- Avoid marking entire pages or layouts as Client Components unnecessarily.
- Prefer server-side data fetching when appropriate.
- Do not fetch data from an internal Route Handler when the same operation can be performed directly through a server-side service.
- Use Next.js navigation APIs such as `Link`, `useRouter`, and `redirect` appropriately.
- Use `next/image` for application images when it provides optimization benefits.
- Use `next/font` for locally hosted or supported font optimization.
- Use the Metadata API for page titles, descriptions, Open Graph metadata, and other SEO requirements.
- Avoid direct DOM manipulation unless there is a clear technical reason.
- Use React hooks according to their intended purpose and rules.
- Never use hooks conditionally or inside loops.
- Use stable and meaningful keys when rendering lists.

## 3. Component design

Every component should have a clear responsibility.

### Component guidelines

- Prefer small, focused components.
- Extract reusable components when there is genuine reuse or a clear responsibility boundary.
- Avoid components that handle unrelated business logic, data fetching, and complex presentation simultaneously.
- Keep presentation logic separate from business operations.
- Use composition instead of excessive boolean props or deeply nested conditional rendering.
- Prefer explicit component props over implicit dependencies.
- Avoid passing large objects when a component only needs a few properties.
- Use children and composition patterns when they make components more flexible.
- Avoid premature abstraction. Similar-looking components do not always need a shared implementation.
- Keep route-specific components close to their route or feature.
- Place genuinely reusable components in the shared component system.

### Component naming

- Use PascalCase for React component names.
- Use descriptive names that communicate purpose.
- Prefer names such as `UserProfileCard`, `ProductFilters`, and `NavigationMenu`.
- Avoid vague names such as `Box`, `Container2`, or `ComponentWrapper` unless they represent a well-defined primitive.

### Component structure

Prefer a predictable structure:

1. Imports.
2. Types and interfaces.
3. Component definition.
4. Local derived values and event handlers.
5. JSX.
6. Export.

Do not force this exact ordering when a simpler structure is clearer.

## 4. TypeScript in the frontend

- Use explicit types for component props.
- Prefer `type` or `interface` consistently with the project's conventions.
- Avoid `any`.
- Use `unknown` when the type is genuinely unknown and narrow it safely.
- Avoid unnecessary type assertions.
- Use discriminated unions for components with multiple mutually exclusive states or variants.
- Define reusable types only when they represent meaningful shared contracts.
- Keep feature-specific types near their owning feature.
- Use optional props only when the component genuinely supports their absence.
- Avoid overly generic components that make their usage difficult to understand.
- Do not duplicate types already inferred from validation schemas or existing contracts.

Example:

```tsx
type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "danger";
  disabled?: boolean;
  onClick?: () => void;
};

export function Button({
  children,
  variant = "primary",
  disabled = false,
  onClick,
}: ButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="..."
    >
      {children}
    </button>
  );
}
```

## 5. Tailwind CSS and styling

Use Tailwind CSS as the primary styling solution.

### General rules

- Prefer Tailwind utility classes over custom CSS when practical.
- Avoid inline styles unless values are dynamic or cannot be expressed cleanly with Tailwind.
- Avoid adding arbitrary values when an existing design token or utility is appropriate.
- Do not create unnecessary CSS files or duplicate styling systems.
- Keep styling close to the component it belongs to.
- Use the project's configured Tailwind version and conventions.
- Avoid mixing multiple styling approaches without a clear reason.
- Extract repeated class combinations into reusable components or utilities when appropriate.
- Use `clsx`, `cn`, or the project's established class composition utility when available.
- Avoid deeply nested ternaries inside `className`.
- Do not use `!important` as a shortcut to resolve styling conflicts.

### Design tokens

Use centralized design tokens for recurring visual decisions.

Examples include:

- Primary and secondary colors.
- Background and surface colors.
- Text and muted text colors.
- Border colors.
- Spacing scale.
- Border radius.
- Shadows.
- Typography sizes and weights.
- Breakpoints.
- Focus indicators.

Avoid introducing arbitrary colors throughout the application.

When the project already has a design system, extend it instead of creating competing tokens.

### Visual consistency

- Use consistent spacing and alignment.
- Maintain a clear visual hierarchy.
- Use typography to communicate importance and structure.
- Avoid excessive shadows, gradients, borders, and decorative effects.
- Use consistent border radius and component dimensions.
- Maintain sufficient contrast between text and backgrounds.
- Ensure buttons, inputs, cards, dialogs, and navigation elements follow consistent visual patterns.

## 6. Responsive design

Every page and component must work across common viewport sizes.

Use a mobile-first approach.

- Start with the smallest supported layout and progressively enhance it.
- Use Tailwind responsive variants such as `sm:`, `md:`, `lg:`, and `xl:`.
- Avoid fixed widths that cause horizontal overflow.
- Prefer flexible layouts using Flexbox and CSS Grid.
- Use responsive spacing and typography where appropriate.
- Ensure navigation works on mobile devices.
- Make tables usable on narrow screens, using horizontal scrolling or an appropriate alternative.
- Ensure dialogs, dropdowns, menus, and popovers fit within the viewport.
- Do not hide important information on mobile simply to simplify the layout.
- Avoid relying exclusively on hover interactions.
- Test layouts at narrow, medium, and wide viewport sizes.

Do not add unnecessary breakpoints. Use the smallest number of breakpoints that supports the design.

## 7. Accessibility

Follow WCAG 2.2 AA as the target accessibility standard.

### Semantic HTML

- Use semantic elements such as `main`, `header`, `nav`, `section`, `article`, and `footer` appropriately.
- Use buttons for actions.
- Use links for navigation.
- Do not use clickable `div` or `span` elements when a semantic interactive element is appropriate.
- Maintain a logical heading hierarchy.
- Use native HTML elements before introducing custom ARIA patterns.

### Keyboard accessibility

- All interactive elements must be keyboard accessible.
- Preserve visible focus indicators.
- Do not remove outlines without providing an accessible replacement.
- Support logical keyboard navigation.
- Ensure dialogs and menus manage focus correctly.
- Avoid keyboard traps.
- Ensure Escape closes dismissible dialogs and overlays when appropriate.

### Forms

- Associate every input with a visible label or accessible name.
- Use the appropriate input type.
- Provide clear validation messages.
- Identify required fields.
- Do not rely only on color to communicate validation errors.
- Connect error messages to their corresponding fields.
- Preserve user input when validation fails.
- Use appropriate autocomplete attributes when applicable.

### Images and icons

- Provide meaningful alternative text for informative images.
- Use empty alt text for purely decorative images.
- Do not communicate essential information exclusively through icons.
- Ensure icon-only buttons have accessible labels.
- Avoid redundant accessible text for decorative icons.

### Contrast and motion

- Maintain sufficient text and interface contrast.
- Respect `prefers-reduced-motion`.
- Avoid animations that may cause discomfort.
- Do not use flashing or rapidly changing visual effects.
- Ensure important information remains available when animations are disabled.

## 8. Forms and user interaction

- Use controlled or uncontrolled form patterns intentionally.
- Avoid unnecessary client-side state for simple forms.
- Validate user input on the server even when client-side validation exists.
- Provide immediate and understandable feedback.
- Disable submission when an operation is genuinely in progress.
- Prevent accidental duplicate submissions.
- Show loading, success, and error states.
- Preserve user input when an operation fails.
- Do not silently discard user-entered information.
- Use appropriate confirmation steps for destructive or irreversible actions.
- Make interactive controls communicate their current state.

Frontend validation improves usability but does not replace server-side validation.

## 9. UI states

Every data-driven component should consider its relevant states.

Depending on the component, implement:

- Loading state.
- Empty state.
- Success state.
- Error state.
- Disabled state.
- Unauthenticated state.
- Unauthorized state.
- Partial data state.

Guidelines:

- Use skeletons when they improve perceived loading experience.
- Avoid showing empty white screens while data is loading.
- Provide useful empty states with a clear next action when appropriate.
- Display errors in understandable language.
- Avoid exposing technical details or stack traces.
- Keep loading indicators proportional to the operation.
- Avoid unnecessary layout shifts when loading content.

Do not add irrelevant states to purely presentational components.

## 10. State management

- Prefer local component state for isolated UI behavior.
- Use React context only when multiple components need shared state within a clear scope.
- Avoid global state for data that can remain local.
- Do not introduce a state management library without a concrete requirement.
- Separate server-owned data from transient client UI state.
- Avoid duplicating the same state in multiple places.
- Derive values from existing state instead of storing redundant copies.
- Keep state transitions predictable.
- Avoid deeply prop-drilling state through unrelated components; use composition or a suitable shared boundary when necessary.

For URL-driven state, such as search filters, pagination, and selected tabs, consider using search parameters when the state should be shareable or survive navigation.

## 11. Data rendering and frontend performance

- Render only the data necessary for the current view.
- Avoid unnecessary re-renders.
- Do not use `useMemo`, `useCallback`, or `React.memo` without a measurable or clear reason.
- Avoid expensive calculations during rendering when they can be performed more efficiently.
- Use pagination or virtualization for genuinely large datasets.
- Avoid rendering large lists without considering performance.
- Use optimized image delivery.
- Lazy-load non-critical client components when appropriate.
- Avoid importing large libraries for small isolated tasks.
- Prefer Server Components when client-side JavaScript is unnecessary.
- Keep third-party scripts and widgets limited to what the application needs.

Detailed performance requirements are defined in `performance.md`.

## 12. Navigation and routing

- Use Next.js `Link` for internal navigation.
- Use appropriate navigation APIs for programmatic navigation.
- Preserve expected browser behavior, including back and forward navigation.
- Provide clear active navigation states.
- Ensure navigation works with keyboard and assistive technologies.
- Avoid unnecessary full-page reloads.
- Use meaningful and predictable URL structures.
- Do not use buttons as substitutes for navigation links.
- Handle unauthorized and unavailable routes appropriately.
- Avoid exposing internal identifiers in URLs unless required by the application design.

## 13. Error and feedback handling

- Use consistent error presentation throughout the application.
- Prefer clear, actionable messages over generic technical errors.
- Do not expose internal implementation details to users.
- Use inline validation for field-level problems.
- Use notifications or toast messages for temporary feedback when appropriate.
- Use dialogs for important confirmations, not for every interaction.
- Avoid showing multiple notifications for the same event.
- Ensure error messages are accessible to assistive technologies.
- Keep error-handling logic out of purely presentational components whenever possible.

## 14. Third-party UI libraries

Before adding a UI library:

1. Check whether the project already has a suitable dependency.
2. Evaluate whether the library supports the project's React and Next.js versions.
3. Consider accessibility and keyboard behavior.
4. Consider bundle size and performance.
5. Consider maintenance and security.
6. Check whether the library can be styled consistently with the existing design system.

Do not install multiple libraries that solve the same problem without a clear reason.

Do not replace existing UI components or design conventions without evaluating the impact.

## 15. SEO and metadata

- Use meaningful page titles and descriptions.
- Define metadata using Next.js Metadata API.
- Use semantic HTML and logical heading structures.
- Provide descriptive link text.
- Add appropriate image alternative text.
- Use canonical URLs when required.
- Ensure public pages can be indexed when intended.
- Prevent private or authenticated pages from being indexed when appropriate.
- Do not rely on client-side rendering alone for essential public content.
- Avoid duplicate titles and descriptions across pages.

## 16. Agent workflow for frontend changes

Before implementing frontend functionality:

1. Inspect existing components and design conventions.
2. Identify whether a suitable component already exists.
3. Determine whether the component belongs to a route, feature, or shared UI layer.
4. Decide whether the component needs to be a Server or Client Component.
5. Identify loading, empty, error, and success states where applicable.
6. Consider responsive behavior and accessibility.
7. Reuse existing design tokens and utilities.
8. Avoid adding unnecessary dependencies.

When creating a new page:

1. Use the existing application layout.
2. Maintain consistent spacing, typography, and visual hierarchy.
3. Use semantic HTML.
4. Implement responsive behavior.
5. Handle relevant UI states.
6. Verify navigation and interactive behavior.
7. Check accessibility and visual consistency.

Do not invent product requirements, brand guidelines, colors, or visual patterns when they have not been established. Use the existing design system or ask for clarification when a consequential visual decision is required.

## 17. Definition of done

A frontend change is complete only when:

- Components have clear responsibilities.
- TypeScript types are explicit and safe.
- Server and Client Component boundaries are appropriate.
- Styling follows the existing design system.
- The interface works on mobile, tablet, and desktop.
- Interactive elements are keyboard accessible.
- Semantic HTML is used appropriately.
- Loading, empty, and error states are handled where relevant.
- Forms provide clear validation and feedback.
- No unnecessary client-side JavaScript or dependencies were introduced.
- SEO metadata is present where applicable.
- No obvious layout shifts, overflow, or visual inconsistencies remain.
- ESLint and TypeScript checks pass.
- Relevant tests are updated or added.
