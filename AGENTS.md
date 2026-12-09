# AGENTS.md

## Project Overview

`emi-calculator` is a React + TypeScript + Vite application for calculating Equated Monthly Installments (EMI), total interest payable, total payment, and amortization schedules.

## Setup Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Lint code
npm run lint

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

The codebase follows a feature-based architecture organized as follows:

```
src/
├── app/              # Application layer (routes, providers, router)
├── components/       # Shared UI components
├── config/           # Global configurations and env variables
├── features/         # Feature-based modules
├── hooks/            # Shared React hooks
├── lib/              # Preconfigured libraries
├── testing/          # Test utilities and mocks
├── types/            # Shared TypeScript types
└── utils/            # Shared utility functions
```

### Feature Structure
Each feature should be self-contained:

```
src/features/awesome-feature/
├── api/         # API calls and hooks for this feature
├── components/  # Feature-specific components
├── hooks/       # Feature-specific hooks
├── stores/      # Feature-specific state
├── types/       # Feature-specific types
└── utils/       # Feature-specific utilities
```

## Code Standards

### TypeScript
- **TypeScript checks (`tsconfig.app.json`)** - Enforces `noUnusedLocals`, `noUnusedParameters`, `erasableSyntaxOnly`, `verbatimModuleSyntax`, and `noFallthroughCasesInSwitch`
- **Type-only imports** - Use `import type` when importing types (`verbatimModuleSyntax`)
- **Type-first approach** - Define types before implementation
- **Relative imports** - Used by default (`@/` alias is not currently configured in `vite.config.ts` or `tsconfig.app.json`)

### Code Style
- **Oxlint** configured via `.oxlintrc.json` (`npm run lint`)
- **Kebab-case** for file and folder names
- **PascalCase** for React components
- **camelCase** for functions and variables

### Architecture Rules
- **No cross-feature imports** - Features should not import from each other
- **Unidirectional flow** - Code flows: shared → features → app
- **Colocation** - Keep related code as close as possible to where it's used

## Component Guidelines

### Best Practices
- **Reuse before creating** - Before writing any code, check existing components in `src/components/` and feature folders for reuse; create a new component only if no suitable one exists
- **Composition over props** - Use children/slots instead of many props
- **Single responsibility** - Each component should have one clear purpose
- **Extract render functions** - Move complex JSX into separate components
- **Limit prop count** - Consider composition if accepting too many props

### Styling
- **Tailwind CSS** (`@tailwindcss/vite`) is the primary styling solution (`@import "tailwindcss";` in `src/index.css`)

## Design Guidelines

Before implementing or modifying any UI, read and follow `DESIGN.md`.

- Treat `DESIGN.md` as the single source of truth for visual design decisions.
- Follow its color palette, typography, spacing, layout, component styles, and design patterns.
- Maintain visual consistency across all pages and components.
- Do not introduce new colors, typography, or styling patterns without a good reason.
- When implementing new components, reuse existing design tokens and established UI patterns.
- If any design instruction conflicts with this file, follow `DESIGN.md` for visual decisions and `AGENTS.md` for architectural and coding decisions.

## State Management Strategy

### Component State
- Use `useState` for simple independent state
- Use `useReducer` for complex state with multiple related updates

### Application State
- Keep state as close to usage as possible
- Avoid premature globalization

## Testing Strategy

### Testing Pyramid
1. **Integration Tests** (primary focus) - Test feature workflows
2. **Unit Tests** - Test shared utilities and complex logic
3. **E2E Tests** - Test critical user journeys

### Testing Patterns
- Test behavior, not implementation details
- Focus on user interactions and outcomes

## Security Considerations

### XSS Prevention
- **Sanitize all user inputs** before rendering
- Validate and escape data at boundaries

## Performance Optimization

### Code Splitting
- **Route-level splitting** - Lazy load pages/routes when needed
- Avoid excessive splitting (balance requests vs. bundle size)

### React Optimizations
- **Children prop pattern** - Prevent unnecessary re-renders
- **State colocation** - Keep state close to where it's used
- **State initializer functions** - For expensive initial computations

### Image Optimization
- Lazy loading for images outside viewport
- Modern formats (WebP) with fallbacks
- Responsive images using srcset

## Error Handling

### Application Errors
- **Error Boundaries** at feature level (not just app level)
- Graceful fallbacks for broken components

## Build and Deployment

### Development
- **Vite** for fast development builds and HMR
- **TypeScript** (`tsc -b`) for compile-time safety
- **Oxlint** for code quality

### Production
- Deploy static build output (`dist/`) to CDN platforms: **Vercel**, **Netlify**, or **AWS CloudFront**

## File Naming Conventions

- **Components**: `kebab-case.tsx` (e.g., `emi-summary.tsx`)
- **Hooks**: `use-kebab-case.ts` (e.g., `use-emi-calculator.ts`)
- **Utilities**: `kebab-case.ts` (e.g., `calculate-emi.ts`)
- **Types**: `kebab-case.ts` (e.g., `emi-types.ts`)
- **Folders**: `kebab-case` throughout

## Key Libraries

### Core
- **React 19** (`react`, `react-dom` `^19.3.1`)
- **TypeScript** (`~7.0.2`)
- **Vite** (`^8.4.0` with `@vitejs/plugin-react`)
- **Oxlint** (`^1.94.0`)

### UI & Styling
- **Tailwind CSS** (`tailwindcss`, `@tailwindcss/vite`)

## Common Patterns

### Feature Development
1. Start with types and validation schemas
2. Build pure calculation/utility functions
3. Build UI components with proper TypeScript integration
4. Add tests covering the feature workflow

### Component Creation
1. Check existing components in `src/components/` and feature folders first; reuse them if available, and create a new component only when none exists
2. Follow composition patterns over prop drilling
3. Include unit tests for components with logic

### State Management
1. Start with local component state
2. Lift to parent component if needed by siblings
3. Move to shared/global state only if needed across features

This architecture prioritizes developer experience, maintainability, and scalability while following React and JavaScript best practices.
