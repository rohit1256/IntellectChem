---
description: Component and page folder structure guidelines
---

# Component and Page Structure Guidelines

This project follows a **folder-based component structure** for better organization and maintainability.

## Component Structure

Each component should be in its own folder with the following structure:

```
src/components/component-name/
├── ComponentName.tsx    # Main component file (PascalCase)
├── ComponentName.css    # Component styles
└── index.ts            # Barrel export for clean imports
```

### Example: BackgroundWrapper Component

```
src/components/background-wrapper/
├── BackgroundWrapper.tsx
├── BackgroundWrapper.css
└── index.ts
```

The `index.ts` file should contain:
```typescript
export { default } from './ComponentName';
```

This allows clean imports:
```typescript
// ✅ Good - clean import
import BackgroundWrapper from './components/background-wrapper';

// ❌ Avoid - verbose import
import BackgroundWrapper from './components/background-wrapper/BackgroundWrapper';
```

## Page Structure

Pages should follow the **same folder-based structure** as components:

```
src/pages/page-name/
├── PageName.tsx        # Main page component (PascalCase)
├── PageName.css        # Page-specific styles
└── index.ts           # Barrel export
```

### Example: Dashboard Page

```
src/pages/dashboard/
├── Dashboard.tsx
├── Dashboard.css
└── index.ts
```

## Naming Conventions

- **Folder names**: kebab-case (e.g., `background-wrapper`, `user-profile`)
- **File names**: PascalCase matching the component/page name (e.g., `BackgroundWrapper.tsx`, `UserProfile.tsx`)
- **Component names**: PascalCase (e.g., `BackgroundWrapper`, `UserProfile`)

## Benefits

1. **Encapsulation**: All related files are grouped together
2. **Scalability**: Easy to add tests, stories, or additional files
3. **Clean imports**: Barrel exports make imports cleaner
4. **Consistency**: Same pattern for components and pages
5. **Discoverability**: Easy to find all files related to a component

## Quick Reference

When creating a new component or page:

1. Create a folder with kebab-case name
2. Add the `.tsx` file with PascalCase name
3. Add the `.css` file with matching name
4. Create `index.ts` with barrel export
5. Import using the folder path
