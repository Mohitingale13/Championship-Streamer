<div align="center">
  <img src="./images/dashboard.webp" alt="Dashboard" width="400"/>
  
  # General Championship Tournament Scorecard
  
  **A dynamic, mobile-first sports scorecard platform built for real-time tournament tracking.**

  **[Access the Live Deployment](https://championship-streamer.onrender.com/)**

  <br />

  [![Live Demo](https://img.shields.io/badge/Live_Demo-Render-46E3B7?style=for-the-badge&logo=render)](https://championship-streamer.onrender.com/)
  [![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
  [![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
</div>

## Overview

The **General Championship Tournament Scorecard** is a complete end-to-end web application designed to track and manage a multi-sport college festival. It provides an intuitive user interface with playful animations for live score updates, match tracking, and team management across 10 different sports (Cricket, Volleyball, Basketball, Football, Kabaddi, Kho-Kho, Badminton, Chess, Carrom, and Table Tennis).

## Features

- **Live Scorecards:** Real-time, instant score updates powered by Server-Sent Events (SSE).
- **Categorized Matches:** Easily navigate between Ongoing, Upcoming, and Previous matches.
- **Team Roster Management:** View squad details, player lists, and captain highlights.
- **Admin Dashboard:** Secure role-based access control for managing matches and updating scores.
- **Playful UI/UX:** A mobile-first, cartoon-themed design powered by Tailwind CSS and Framer Motion for bouncy interactions.

## Demo Video

<div align="center">
  <img src="./images/demo_video.webp" alt="General Championship Demo Video" width="400" />
</div>

## UI Showcase

<div align="center">
  <img src="./images/scorecard.webp" alt="Live Scorecard" width="250"/>
  <img src="./images/sports.webp" alt="Sports Categories" width="250"/>
</div>

## Tech Stack

### Frontend Architecture
- **Framework:** React 18 with TypeScript
- **Routing:** Wouter (Lightweight React Router)
- **State Management:** TanStack React Query (Surgically updated via SSE stream)
- **Styling:** Tailwind CSS with a custom cartoon-themed design system
- **UI Components:** shadcn/ui library with Radix UI primitives
- **Animations:** Framer Motion
- **Build Tool:** Vite

### Backend Architecture
- **Runtime:** Node.js with Express
- **Language:** TypeScript (ESM Modules)
- **Real-Time Data:** Server-Sent Events (SSE) with persistent connection management
- **API Design:** RESTful endpoints with Zod payload validation
- **Database ORM:** Drizzle ORM
- **Database:** PostgreSQL (with Drizzle Kit for migrations)
- **Authentication:** Passport.js (OIDC) with `connect-pg-simple` for PostgreSQL-backed session storage

## Local Development Setup

To run this project locally, follow these steps:

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd Championship-Streamer
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env` file in the root directory and add the required variables:
   ```env
   DATABASE_URL=your_postgresql_connection_string
   SESSION_SECRET=your_session_secret
   ISSUER_URL=your_oidc_issuer_url
   ```

4. **Run database migrations:**
   ```bash
   npm run db:push
   ```

5. **Start the development server:**
   ```bash
   npm run dev
   ```
   The application will be accessible at `http://localhost:5000`.

## Build & Production

- Create a production build (uses custom esbuild script for server and Vite for client):
  ```bash
  npm run build
  ```
- Start in production mode:
  ```bash
  npm run start
  ```

---
<div align="center">
  Built for the General Championship Tournament.
</div>
## Testing & CI/CD

- **Unit Testing:** Powered by **Vitest** and **React Testing Library** (using happy-dom for a fast, lightweight DOM simulation).
- **CI/CD Pipeline:** Automated GitHub Actions workflows ensure all tests and type checks pass cleanly on every push, maintaining code reliability.
