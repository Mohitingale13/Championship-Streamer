# General Championship Tournament - Sports Scorecard

## Overview
Link: https://championship-streamer.onrender.com/
## 
A mobile-first, dynamic sports scorecard website for a college sports fest called "General Championship Tournament". The application provides real-time score updates, match tracking, and team management for 10 different sports including Cricket, Volleyball, Basketball, Football, Kabaddi, Kho-Kho, Badminton, Chess, Carrom, and Table Tennis.

The platform features:
- Live match scorecards with real-time updates (5-second polling)
- Categorized match views (Ongoing, Upcoming, Previous)
- Team squads with player rosters and captain highlights
- Admin dashboard for match management and score updates
- Cartoon-style UI with playful animations using Framer Motion

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state with 5-second polling for live scores
- **Styling**: Tailwind CSS with custom cartoon-themed design system (rounded corners, bold borders, playful colors)
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **Animations**: Framer Motion for bouncy, cartoon-like interactions
- **Build Tool**: Vite with custom path aliases (@/, @shared/, @assets/)

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript with ESM modules
- **API Design**: RESTful endpoints defined in shared/routes.ts with Zod validation
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Session Management**: express-session with connect-pg-simple for PostgreSQL session storage

### Authentication System
- **Provider**: Auth using OpenID Connect (OIDC)
- **Session Storage**: PostgreSQL-backed sessions via connect-pg-simple
- **Admin Access**: Role-based access control for match management operations
- **Strategy**: Passport.js with OIDC strategy

### Data Layer
- **Database**: PostgreSQL (configured via DATABASE_URL environment variable)
- **Schema Location**: shared/schema.ts with Drizzle table definitions
- **Migrations**: Drizzle Kit with migrations output to ./migrations directory
- **Key Tables**: sports, departments, players, matches, users, sessions


### Build & Development
- **Development**: `npm run dev` - runs tsx with hot reload
- **Production Build**: Custom esbuild script bundles server, Vite builds client
- **Database Sync**: `npm run db:push` - pushes schema changes via Drizzle Kit

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connection via DATABASE_URL environment variable
- **Drizzle ORM**: Database operations and schema management
- **connect-pg-simple**: Session storage in PostgreSQL

### Authentication
- **Auth (OIDC)**: Primary authentication provider
- **openid-client**: OIDC client library for Auth
- **Passport.js**: Authentication middleware

### Required Environment Variables
- `DATABASE_URL`: PostgreSQL connection string (required)
- `SESSION_SECRET`: Secret for session encryption (required for auth)
- `ISSUER_URL`: OIDC issuer URL 

### Key NPM Packages
- **Frontend**: react, wouter, @tanstack/react-query, framer-motion, date-fns, tailwindcss
- **Backend**: express, drizzle-orm, passport, express-session, zod
- **UI**: @radix-ui components, shadcn/ui, class-variance-authority, lucide-react