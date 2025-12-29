# Powerpuff Girls TV Guide

A Next.js application for exploring the Powerpuff Girls TV show and its episodes, built with TypeScript, Tailwind CSS, and modern React patterns.

## Tech Stack

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript** (strict mode)
- **Tailwind CSS 4**
- **Vitest** + React Testing Library
- **ESLint** + Prettier

## Features

### Core Features
- **Show Details Page**: Display show information with a list of all episodes
- **Episode Details Page**: Individual episode pages with full details
- **Server-Side Rendering**: All data fetching happens on the server using React Server Components
- **Responsive Design**: Mobile-first, fully responsive layout
- **Accessibility**: WCAG-compliant with ARIA labels, semantic HTML, and keyboard navigation

### Bonus Features
- **Search**: Real-time episode search with case-insensitive matching
- **Favorites**: Add/remove episodes to favorites with localStorage persistence
- **View Modes**: Toggle between list and grid views (preference saved to localStorage)
- **Favorites Filter**: Show only favorited episodes
- **Placeholder Images**: Accessible placeholders for episodes without images

## Getting Started

### Prerequisites

- Node.js 18+ (LTS version recommended)
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm run start
```

## Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run test` - Run tests in watch mode
- `npm run test:ui` - Run tests with UI
- `npm run test:coverage` - Run tests with coverage

## Project Structure

```
powerpuff-girls-tv-guide/
├── app/                          # Next.js App Router
│   ├── page.tsx                  # Show details page (home)
│   ├── episode/[id]/page.tsx     # Episode details page
│   └── layout.tsx                # Root layout
├── components/                   # React components
│   ├── ShowHeader/               # Show header components
│   ├── EpisodeList/              # Episode list with filters
│   ├── EpisodeCard/              # Episode card variants
│   ├── EpisodeDetails/           # Episode details components
│   ├── FavoriteButton.tsx        # Favorite toggle button
│   ├── SearchInput.tsx           # Search input component
│   ├── ViewToggle.tsx            # List/Grid view toggle
│   └── FavoritesFilter.tsx       # Favorites filter button
├── hooks/                        # Custom React hooks
│   ├── useLocalStorage.ts        # localStorage management
│   ├── useFavorites.ts           # Favorites state management
│   └── useEpisodeFilters.ts      # Episode filtering logic
├── lib/                          # Utility functions
│   ├── api.ts                    # TVMaze API client
│   └── utils.ts                  # Helper functions
├── types/                        # TypeScript definitions
│   └── tv-show.ts                # Show and Episode types
└── __tests__/                    # Test files
    ├── api.test.ts               # API tests
    ├── utils.test.ts             # Utility tests
    ├── hooks.test.ts             # Hook tests
    └── components/               # Component tests
```

## Architecture Decisions

### Server vs Client Components

**Server Components (RSC)**:
- Pages (`app/page.tsx`, `app/episode/[id]/page.tsx`) - For data fetching and SEO
- Static components (`ShowHeader`, `EpisodeInfo`, etc.) - No interactivity needed
- Benefits: Zero JavaScript bundle size, server-side data fetching, better SEO

**Client Components**:
- `EpisodeList` - Manages search, filters, and view mode state
- `EpisodeDetails` - Manages favorite state for individual episodes
- Interactive components (`FavoriteButton`, `SearchInput`, etc.) - Requires user interaction
- Reason: These components need React hooks, event handlers, and browser APIs (localStorage)

### Data Fetching Strategy

- **Server-Side Rendering (SSR)**: All pages fetch data on the server using `async` page components
- **No Client-Side Fetching**: No TanStack Query or SWR needed for this use case
- **Caching**: Next.js automatically caches fetch requests with `force-cache` by default
- **Type Safety**: Strong typing for all API responses with TypeScript interfaces

### State Management

- **No Global State Library**: Application state is simple enough for local state
- **localStorage for Persistence**: Favorites and view preferences saved locally
- **Custom Hooks**: Encapsulate localStorage logic and state management
  - `useLocalStorage`: Generic hook for localStorage with hydration safety
  - `useFavorites`: Manages favorite episodes with counts
  - `useEpisodeFilters`: Filters episodes based on search and favorites

### Hydration Strategy

- **Problem**: localStorage values differ between server (undefined) and client (actual values)
- **Solution**: `isMounted` pattern - render consistent state on server and initial client render, then update after hydration
- **Implementation**: Used in `EpisodeList` and `EpisodeDetails` to prevent hydration mismatches

### Component Architecture

- **Separation of Concerns**: Components split by feature/domain
- **Composition**: Small, focused components that compose together
- **Reusability**: Generic components like `FavoriteButton` used across the app
- **TypeScript**: Strict typing with interfaces for all props

## Key Trade-offs

### 1. Atlassian Design System

**Decision**: Did not use Atlassian Design System

**Reasoning**:
- Version compatibility issues with React 19, Next.js 16, and ESLint
- Not a hard requirement in the assignment
- Custom Tailwind implementation was faster and more reliable

**Alternative**: With more time, could properly integrate by:
- Reading through documentation thoroughly
- Resolving peer dependency conflicts step by step
- Potentially downgrading to compatible versions

### 2. Client-Side Filtering vs Server-Side Pagination

**Decision**: Client-side filtering with all episodes loaded at once

**Reasoning**:
- Only 120 episodes - small dataset that fits easily in memory
- Instant search/filter results with no network latency
- Simpler implementation without pagination state management

**Trade-off**: For larger datasets (1000+ items), server-side pagination would be necessary

### 3. localStorage vs Database

**Decision**: localStorage for favorites persistence

**Reasoning**:
- No backend required for this frontend challenge
- Simple persistence that works offline
- Appropriate for user preferences and non-critical data

**Trade-off**: Data doesn't sync across devices, no server-side validation

### 4. No Loading Skeletons on Initial Page Load

**Decision**: Server-side rendering means content is ready on first paint

**Reasoning**:
- RSC renders complete HTML on server
- No loading states needed for initial page load
- Better Core Web Vitals (FCP, LCP)

**Trade-off**: Slightly longer TTFB, but better perceived performance

### 5. Inline Event Handlers

**Decision**: Arrow functions in JSX for event handlers in some components

**Reasoning**:
- Simpler code for simple operations (e.g., `onClick={() => setActive(!active)}`)
- No performance impact with React 19's optimizations
- Easier to read when logic is trivial

**Trade-off**: For complex handlers, extracted to named functions for testability

## Testing Strategy

### Test Coverage: 69 Tests Across 6 Files

**Utility Tests** (`utils.test.ts`, `api.test.ts`):
- String manipulation (`stripHtml`, `formatDate`, `formatRuntime`)
- API client functions with mocked fetch responses
- Error handling and edge cases

**Hook Tests** (`hooks.test.ts`):
- `useLocalStorage`: initialization, saving, loading, complex objects
- `useFavorites`: add, remove, toggle, count tracking
- `useEpisodeFilters`: search, favorites filter, combined filters
- localStorage properly mocked for Node.js environment

**Component Tests** (`components/*.test.tsx`):
- Rendering with various props
- User interactions (clicks, typing)
- Accessibility attributes (ARIA labels, roles, semantic HTML)
- Edge cases (missing data, empty states)

### What's Tested
- ✅ Core functionality (episode rendering, filtering, favorites)
- ✅ User interactions (clicking, searching, toggling)
- ✅ Accessibility (ARIA attributes, keyboard navigation)
- ✅ Edge cases (missing images, empty summaries)
- ✅ State management (localStorage, favorites)

### What Could Be Tested (With More Time)
- Integration tests for full user flows
- Visual regression tests
- Performance tests for large datasets
- E2E tests with Playwright

## Accessibility

### Implemented Features

**Semantic HTML**:
- Proper heading hierarchy (`h1` → `h2` → `h3`)
- `<nav>`, `<main>`, `<article>`, `<section>` elements
- Lists use `<ul>`, `<ol>` with proper roles

**ARIA Attributes**:
- `aria-label` on interactive elements
- `aria-pressed` for toggle buttons (favorites, view mode)
- `aria-hidden` for decorative elements (emoji icons)
- Descriptive labels for screen readers

**Keyboard Navigation**:
- All interactive elements are keyboard accessible
- Focus indicators on all focusable elements
- Logical tab order throughout the application

**Color Contrast**:
- WCAG AA compliant contrast ratios
- Placeholder text uses `text-gray-700` on `bg-gray-300` (4.5:1 contrast)
- Fixed accessibility issues caught by Lighthouse audits

**Screen Reader Support**:
- Descriptive alt text for images
- "No Image" placeholder announced for missing images
- Status updates announced (e.g., favorite added/removed)

**Lighthouse Accessibility Score**: 100/100

### Future Improvements (With More Time)

- **Comprehensive Screen Reader Testing**: Test with NVDA, JAWS, and VoiceOver
- **Focus Management**: Trap focus in modals, manage focus on route changes
- **Live Regions**: Use `aria-live` for dynamic content updates
- **Reduced Motion**: Respect `prefers-reduced-motion` for animations
- **High Contrast Mode**: Test and optimize for Windows High Contrast Mode

## Future Improvements

### Performance Optimizations

**Search Throttling/Debouncing**:
- Current: Filters on every keystroke
- Improvement: Debounce search input (300ms) to reduce re-renders
- Benefit: Better performance for larger datasets
- Note: Not necessary for 120 episodes, but important at scale

**Virtual Scrolling**:
- Current: Renders all filtered episodes in DOM
- Improvement: Use `react-virtual` or `react-window` for long lists
- Benefit: Render only visible items, better performance for 1000+ episodes
- Note: Not needed for current dataset size

**Image Optimization**:
- Current: Uses Next.js `Image` component (already optimized)
- Improvement: Add blur placeholders, priority loading for above-fold images
- Benefit: Better perceived performance and LCP scores

**Backend Pagination**:
- Current: Load all episodes at once (TVMaze API returns all)
- Improvement: If API supported pagination, implement server-side pagination
- Benefit: Faster initial page load for very large datasets

### Feature Enhancements

**Favorites Sync**:
- Add backend API to sync favorites across devices
- User authentication with sessions

**Advanced Search**:
- Fuzzy search on episode names, descriptions, season/episode numbers
- Use libraries like `fuse.js` for better search relevance
- Filter by season, air date range, runtime
- Sort options (date, name, season/episode number)

**Episode Notes**:
- Allow users to add personal notes to episodes
- Store in localStorage or backend database

**Watch Progress**:
- Track which episodes have been watched
- Progress bar for show completion

**Share Functionality**:
- Share favorite episodes via URL
- Generate shareable lists

**Enhanced Episode Pages**:
- Fetch and display cast/actors information using TVMaze API
- Show crew details (director, writer, etc.)
- Display guest stars and character information
- Add episode ratings and reviews

### Code Quality

**Error Boundaries**:
- Add React Error Boundaries for graceful error handling
- Show user-friendly error messages

**Analytics**:
- Track user interactions (favorites, searches)
- Monitor performance metrics (Web Vitals)

**Internationalization (i18n)**:
- Support multiple languages
- Use `next-intl` or similar library

**Dark Mode**:
- Implement dark theme toggle
- Respect `prefers-color-scheme` media query

## API

This project uses the [TVMaze API](http://www.tvmaze.com/api) to fetch show and episode information.

**Endpoints Used**:
- `GET /singlesearch/shows?q=powerpuff-girls` - Search for the show
- `GET /shows/:id/episodes` - Get all episodes for a show
- `GET /episodes/:id` - Get individual episode details

**Caching**: Next.js automatically caches fetch requests by default.

## License

MIT
