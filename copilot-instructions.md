# GitHub Copilot Instructions for Next-Gen Learning Dashboard

## Project Overview

This is a Next-Gen Learning Dashboard built with Next.js 15+, Supabase, Tailwind CSS, and Framer Motion. The project uses Server Components for data fetching and implements a modern Bento Grid layout with smooth animations.

## Key Technologies

- **Framework**: Next.js 15+ with App Router
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS with custom dark theme
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Language**: TypeScript

## Development Guidelines

### Component Structure

- **Server Components**: `app/page.tsx` for main dashboard with data fetching
- **Client Components**: All UI components use "use client" for interactivity
- **Composition**: Components accept props for flexibility and reusability

### Styling Rules

- Use Tailwind CSS classes exclusively
- Follow dark theme colors: `dark-50` through `dark-950`, `accent-purple`, `accent-blue`, `accent-pink`
- Implement responsive design with mobile-first approach
- Use custom animations from `tailwind.config.ts`

### Animation Standards

- Import `motion` from `framer-motion` in animated components
- Use `motion.div`, `motion.button`, etc. for animated elements
- Apply consistent animation patterns: `initial`, `animate`, `transition`, `whileHover`
- Add delays for staggered animations in lists

### Data Fetching

- Use Supabase client from `lib/supabase.ts`
- Implement error handling with try-catch
- Use `Suspense` boundaries with skeleton loaders
- Leverage Server Components for performance

## File Organization

```
app/                    # Next.js app directory
├── layout.tsx          # Root layout with metadata
├── page.tsx            # Main dashboard page
├── loading.tsx         # Loading skeleton UI
└── globals.css         # Global styles

components/            # Reusable React components
├── Sidebar.tsx         # Navigation sidebar
├── HeroTile.tsx        # Welcome card
├── CourseCard.tsx      # Course item
├── ActivityTile.tsx    # Activity chart
├── SkeletonLoaders.tsx # Loading states
└── ErrorBoundary.tsx   # Error handling

lib/                   # Utilities and helpers
└── supabase.ts        # Supabase client and functions
```

## When Adding Features

1. **New Components**: Create in `components/` folder, export as default
2. **New Pages**: Create in `app/` folder with layout.tsx if needed
3. **Data Operations**: Add functions to `lib/supabase.ts`
4. **Styling**: Use Tailwind classes, extend in `tailwind.config.ts` if needed
5. **Animations**: Follow existing Framer Motion patterns

## Best Practices

- ✅ Type all props with TypeScript interfaces
- ✅ Use semantic HTML elements
- ✅ Implement proper error boundaries
- ✅ Add loading states with skeleton loaders
- ✅ Test responsive design on all breakpoints
- ✅ Optimize images and assets
- ✅ Keep bundle size minimal

## Environment Setup

Required environment variables in `.env.local`:
- `NEXT_PUBLIC_SUPABASE_URL`: Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Supabase anonymous key

See `.env.example` for template.

## Common Tasks

### Running Development Server
```bash
npm run dev
```

### Building for Production
```bash
npm run build && npm start
```

### Type Checking
```bash
npm run type-check
```

### Linting
```bash
npm run lint
```

## Performance Considerations

- Server Components fetch data once at request time
- Client Components use Client-side interactivity
- Suspense boundaries prevent layout shifts
- Tailwind CSS with JIT compilation for minimal CSS
- Framer Motion uses CSS transforms for 60fps animations

## Responsive Breakpoints

- Mobile: < 640px (single column)
- Tablet: 640px - 1024px (2 columns)
- Desktop: > 1024px (3 columns with full Bento grid)

## Testing Checklist

- [ ] Dashboard loads without errors
- [ ] Sidebar toggles on mobile
- [ ] Courses load from Supabase
- [ ] Animations are smooth
- [ ] Responsive design works on all screen sizes
- [ ] No console errors or warnings
- [ ] Loading skeletons appear briefly
- [ ] Error boundaries catch errors gracefully

## Deployment

The project is optimized for Vercel deployment. Environment variables must be set in hosting platform's settings.

---

Last updated: 2024
