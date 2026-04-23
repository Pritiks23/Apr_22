# Contributing Guide

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Start development server: `npm run dev`
4. Open http://localhost:3000

## Development Workflow

### Branch Naming
- `feature/feature-name` - New features
- `fix/bug-name` - Bug fixes
- `refactor/description` - Code improvements
- `docs/description` - Documentation

### Commit Messages
Follow conventional commits:
- `feat: add new visualization`
- `fix: resolve metrics update issue`
- `refactor: simplify chart component`
- `docs: update deployment guide`
- `style: improve component styling`
- `perf: optimize re-render performance`

### Code Style

#### TypeScript
- Use strict mode
- Define interfaces for all props
- Avoid `any` types
- Use const over let

#### React
- Functional components only
- Use hooks for state management
- Memoize expensive operations
- Use descriptive component names

#### Tailwind CSS
- Use utility-first approach
- Define custom colors in tailwind.config.js
- Use responsive prefixes (md:, lg:)
- Organize classes logically

### Component Template

```typescript
'use client'

import { ReactNode } from 'react'

interface ComponentProps {
  title: string
  children?: ReactNode
}

/**
 * Brief description of what this component does
 * 
 * @param title - Display title
 * @param children - Nested content
 */
export default function Component({ title, children }: ComponentProps) {
  return (
    <div className="bg-slate-900 rounded-lg p-4">
      <h2 className="text-lg font-bold">{title}</h2>
      {children}
    </div>
  )
}
```

## Testing

```bash
# Run tests
npm test

# Watch mode
npm test -- --watch

# Coverage report
npm test -- --coverage
```

## Performance Tips

1. **Code Splitting**: Next.js handles automatic splitting
2. **Image Optimization**: Use next/image for images
3. **Lazy Loading**: Use dynamic() for heavy components
4. **Caching**: Leverage browser cache headers
5. **Monitoring**: Use Lighthouse for audits

### Bundle Analysis
```bash
npm install -D @next/bundle-analyzer
# Configure in next.config.js to see bundle size
```

## Pull Request Process

1. Create feature branch from `main`
2. Make changes following style guide
3. Test locally with `npm run dev`
4. Lint code: `npm run lint`
5. Build production: `npm run build`
6. Commit with conventional messages
7. Push branch and open PR with description
8. Address review feedback
9. Merge when approved

### PR Description Template
```markdown
## Description
Brief summary of changes

## Type of Change
- [ ] New feature
- [ ] Bug fix
- [ ] Documentation
- [ ] Performance improvement

## Testing
How to test these changes:

## Screenshots (if applicable)

## Checklist
- [ ] Code follows style guide
- [ ] Tests pass locally
- [ ] No console errors/warnings
- [ ] Documentation updated
- [ ] No breaking changes
```

## Adding New Features

### New Chart Component

1. Create component in `components/`
2. Import charting library (Recharts)
3. Define data interface
4. Add to Dashboard.tsx
5. Update README with description

### New Metric

1. Add to MetricsGrid data array
2. Define icon and color
3. Add calculation logic
4. Update README metrics table

### New API Integration

1. Create fetch function in `lib/api.ts`
2. Add error handling
3. Implement data transformation
4. Update components to use new data
5. Add environment variable if needed

## Debugging

### Chrome DevTools
- React DevTools extension
- Redux DevTools for state
- Network tab for API calls

### Console Logging
```typescript
console.log() // Development only
console.error() // Errors
console.warn() // Warnings
```

### Next.js Debug
```bash
NODE_DEBUG=* npm run dev
```

## Documentation

- Update README.md for user-facing changes
- Update PROJECT_STRUCTURE.md for structural changes
- Add JSDoc comments for functions
- Document complex logic inline
- Keep examples current

## Common Issues

### Tailwind Classes Not Applying
- Check class names in tailwind.config.js content
- Verify filenames are included in glob patterns
- Rebuild with `npm run dev`

### Build Fails
- Check TypeScript errors: `npm run build`
- Verify all imports/exports
- Look for console errors

### Performance Issues
- Use Chrome DevTools Performance tab
- Check for unnecessary re-renders
- Profile with React DevTools Profiler

## Getting Help

- Check existing issues and PRs
- Review documentation
- Ask in discussions/issues
- Contact maintainers

## Code Review Checklist

Reviewers should verify:
- [ ] Code follows style guide
- [ ] Tests are added/passing
- [ ] No breaking changes
- [ ] Documentation is updated
- [ ] Performance acceptable
- [ ] Security considerations addressed
- [ ] No console errors/warnings
- [ ] Accessibility standards met

## Release Process

1. Update version in package.json
2. Update CHANGELOG
3. Create release branch
4. Tag release: `git tag v1.0.0`
5. Push tag: `git push origin v1.0.0`
6. Create GitHub release
7. Deploy to production

## Questions?

Open an issue with the `question` label or discuss in project discussions.

Thank you for contributing! 🚀
