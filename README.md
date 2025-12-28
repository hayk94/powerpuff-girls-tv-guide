# Powerpuff Girls TV Guide

A Next.js application for exploring the Powerpuff Girls TV show and its episodes, built with TypeScript, Tailwind CSS, and modern React patterns.

## Tech Stack

- **Next.js 16** (App Router)
- **React 18.3.1**
- **TypeScript** (strict mode)
- **Tailwind CSS 4**
- **Vitest** + React Testing Library
- **ESLint** + Prettier

## Getting Started

### Prerequisites

- Node.js (LTS version recommended)
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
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
├── app/                    # Next.js App Router pages
├── components/             # React components
├── lib/                    # Utility functions and API clients
├── types/                  # TypeScript type definitions
└── __tests__/             # Test files
```

## Architecture Decisions

(To be documented as the project develops)

## Key Trade-offs

(To be documented as the project develops)

## Future Improvements

(To be documented as the project develops)

## API

This project uses the [TVMaze API](http://www.tvmaze.com/api) to fetch show and episode information.
