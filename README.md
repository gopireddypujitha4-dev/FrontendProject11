# Next-Gen Learning Dashboard

A futuristic, highly animated student learning dashboard built with modern web technologies.

## Features

- ✨ **Modern UI**: Dark mode only with gradient accents and smooth animations
- 🎯 **Bento Grid Layout**: Responsive grid-based dashboard layout
- 🔄 **Real-time Data**: Fetches live course data from Supabase
- 🎬 **Smooth Animations**: Framer Motion animations for polished interactions
- 📱 **Fully Responsive**: Desktop, tablet, and mobile optimized
- ⚡ **Server Components**: Server-side data fetching for performance
- 🛡️ **Type-Safe**: 100% TypeScript
- 🎨 **Zero Layout Shifts**: Optimized for Core Web Vitals

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| Next.js 15+ | Frontend Framework with App Router |
| Supabase | Backend-as-a-Service & PostgreSQL Database |
| Tailwind CSS | Utility-first CSS framework |
| Framer Motion | Animation library |
| Lucide React | Icon library |
| TypeScript | Type safety |

## Quick Start

### 1. Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### 2. Installation

```bash
# Clone or setup the project
cd GenLearningDashboardProject

# Install dependencies
npm install
```

### 3. Supabase Setup

1. **Create a Supabase Project**
   - Go to [supabase.com](https://supabase.com)
   - Sign up for a free account
   - Create a new project

2. **Create the Courses Table**
   
   In Supabase SQL Editor, run:

```sql
CREATE TABLE courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    progress INTEGER NOT NULL CHECK (progress >= 0 AND progress <= 100),
    icon_name TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Add sample data
INSERT INTO courses(title, progress, icon_name)
VALUES
('Advanced React Patterns', 75, 'Code'),
('Next.js Fundamentals', 90, 'BookOpen'),
('Database Design', 60, 'Database'),
('Java Full Stack', 80, 'Laptop'),
('Web Performance', 70, 'Zap'),
('System Design', 55, 'Brain');
```

3. **Enable RLS (Row Level Security)**
   - Go to Authentication > Policies
   - Click on `courses` table
   - Enable read access for anonymous users (for demo purposes)

4. **Copy Credentials**
   - Go to Project Settings > API
   - Copy your Project URL and Anon Key

### 4. Environment Configuration

Create `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

Replace the values with your actual Supabase credentials.

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the dashboard.

## Project Structure

```
GenLearningDashboardProject/
├── app/
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Dashboard page
│   ├── loading.tsx          # Loading skeleton
│   └── globals.css          # Global styles
│
├── components/
│   ├── Sidebar.tsx          # Navigation sidebar
│   ├── HeroTile.tsx         # Welcome hero card
│   ├── CourseCard.tsx       # Individual course card
│   ├── ActivityTile.tsx     # Weekly activity chart
│   ├── SkeletonLoaders.tsx  # Loading skeletons
│   └── ErrorBoundary.tsx    # Error handling
│
├── lib/
│   └── supabase.ts          # Supabase client & utilities
│
├── public/                  # Static assets
│
├── .env.local              # Environment variables (local)
├── .env.example            # Environment template
├── package.json            # Dependencies
├── tsconfig.json           # TypeScript config
├── next.config.ts          # Next.js config
├── tailwind.config.ts      # Tailwind config
└── postcss.config.js       # PostCSS config
```

## Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Type checking
npm run type-check
```

## UI Components

### Sidebar
- Collapsible navigation menu
- Active state highlighting
- Smooth animations on mobile and desktop
- Menu items: Dashboard, Courses, Activity, Settings

### Hero Tile
- Welcome message with user name
- Learning streak counter
- Achievement badges
- Gradient background with glow effects

### Course Cards
- Dynamic course data from Supabase
- Animated progress bars
- Color-coded by index
- Hover animations

### Activity Tile
- Weekly activity bar chart
- Statistics footer (total hours, days active, average)
- Hover tooltips
- Trend indicator

## Design System

### Colors
- **Background**: `#020617` → `#111827`
- **Cards**: `#1E293B` → `#1F2937`
- **Accents**: Purple, Blue, Pink gradients

### Dark Mode
- Built-in dark mode (only mode supported)
- High contrast for accessibility
- Smooth transitions

### Animations
- Entry animations for cards
- Hover effects for interactivity
- Progress bar animations
- Glow effects for hero tile

## Performance Optimizations

- ✅ Server-side rendering for courses data
- ✅ Lazy loaded components with Suspense
- ✅ Loading skeletons to prevent layout shifts
- ✅ Image optimization
- ✅ CSS-in-JS with Tailwind (minimal bundle)
- ✅ Smooth animations using CSS transforms

## Responsive Design

- **Mobile** (< 640px): Single column, collapsible sidebar
- **Tablet** (640px - 1024px): 2-column grid
- **Desktop** (> 1024px): 3-column Bento grid

## Customization

### Add More Courses
Update the Supabase table with new courses:

```sql
INSERT INTO courses(title, progress, icon_name)
VALUES ('Your Course Title', 75, 'IconName');
```

Available icon names: `Code`, `BookOpen`, `Database`, `Laptop`, `Brain`, `Zap`, `Target`, `Award`

### Change Colors
Edit `tailwind.config.ts` to customize the color palette.

### Modify Animations
Adjust Framer Motion variants in component files.

## Deployment

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Deploy to Other Platforms

The project works with any Next.js hosting provider:
- Netlify
- Railway
- Render
- AWS Amplify

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Environment Variables Reference

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key | Yes |

## Troubleshooting

### 1. **Courses Not Loading**
- Check `.env.local` has correct Supabase credentials
- Verify RLS policies allow read access
- Check browser console for errors

### 2. **Build Errors**
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Try building again
npm run build
```

### 3. **Animations Not Working**
- Ensure Framer Motion is installed: `npm install framer-motion`
- Check browser support (latest Chrome/Firefox/Safari)

### 4. **Styling Issues**
- Verify Tailwind CSS is configured correctly
- Run `npm run dev` and check for console errors
- Clear browser cache

## Future Enhancements

- [ ] User authentication
- [ ] Personalized dashboard
- [ ] Course recommendations
- [ ] Achievement badges
- [ ] Mobile app
- [ ] Dark/Light mode toggle
- [ ] Export progress reports
- [ ] Social features

## License

MIT License - feel free to use this project for your major project!

## Support

For questions or issues:
1. Check the [Supabase documentation](https://supabase.com/docs)
2. Review [Next.js documentation](https://nextjs.org/docs)
3. Check console errors in browser DevTools

---

**Happy Learning! 🚀**
