# General Championship Tournament - Setup & Handover Guide

Welcome! If you are a student from the upcoming college batches, this guide will help you understand, run, and manage the **General Championship (GC) Sports Scorecard** application. 

This platform was built to track scores, schedules, and points for the college sports fest in real-time.

---

## 🎯 What This Project Does
1. **Live Scoreboard**: Real-time scores and match status updates (Ongoing, Upcoming, Completed) for 10 sports.
2. **GC Points Table**: An automated, rank-sorted leaderboard of all 8 departments based on their wins and runner-up finishes.
3. **Admin Dashboard**: A secure portal (`/admin`) for organizers to log in and update scores, modify teams, and manage GC points.
4. **Local Backups**: A quick command to dump the entire database state to a JSON file so that data isn't lost if the database goes down.

---

## 💻 Tech Stack
- **Frontend**: React (v18), TypeScript, Vite, Tailwind CSS, shadcn/ui, Framer Motion (for animations), TanStack React Query (for server state & 5s live polling).
- **Backend**: Node.js, Express, Passport.js (for admin authentication).
- **Database**: PostgreSQL (configured via Drizzle ORM).

---

## 🚀 Quick Local Setup

Follow these steps to run the project on your machine:

### 1. Prerequisites
Make sure you have the following installed:
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- A PostgreSQL database (e.g., running locally, or a free cloud database like [Neon.tech](https://neon.tech/))

### 2. Installation
Clone the repository and install the dependencies:
```bash
npm install
```

### 3. Configure Environment Variables
Create a file named `.env` in the root of the project and add the following variables:
```env
# Database connection string
DATABASE_URL="postgresql://username:password@localhost:5432/your_database_name"

# Session encryption secret (use a random string)
SESSION_SECRET="your_session_secret_here"

# Optional: Admin credentials (defaults to IT2026 / passport if not specified)
ADMIN_USERNAME="IT2026"
ADMIN_PASSWORD="passport"
```

### 4. Setup Database Schema
Push the Drizzle schema to your PostgreSQL database. This will create all the required tables automatically:
```bash
npm run db:push
```

### 5. Run the Server
Start the development server:
```bash
npm run dev
```
Once started, open your browser and go to `http://localhost:5000`.

---

## 🛡️ Database Auto-Healing & Seeding
You don't need to manually insert categories or admin credentials. The application features **Auto-Seeding** on startup. 

The first time you start the server (`npm run dev`), the backend will check if the database is empty. If it is, it will automatically populate:
- **Admin account**: Created using your `.env` credentials (or `IT2026`/`passport`).
- **10 Sports**: Cricket, Volleyball, Basketball, Football, Kabaddi, Kho-Kho, Badminton, Chess, Carrom, and Table Tennis.
- **8 Departments**: Initializes all engineering departments in the GC standings with 0 points.

---

## 🏆 Managing the Tournament (Admins)

1. Navigate to `http://localhost:5000/admin`.
2. Log in using your admin credentials (default: `IT2026` / `passport`).
3. **Sports Tab**: View available sports.
4. **Matches Tab**: Add new matches, change status to **Live** to update scores in real-time, or mark as **Completed**. 
   * *Note: When a match is completed, the sport-specific points table updates automatically.*
5. **GC Points Tab**: Manage the overall department leaderboard. You can manually adjust wins, runner-up counts, and total points.

---

## 💾 Backing Up Your Data
Free-tier hosting providers (like Render or older Supabase databases) sometimes delete or pause inactive databases. 

To prevent data loss:
- Run this command periodically during the tournament (especially at the end of each day):
  ```bash
  npm run backup
  ```
- This will generate a `backup.json` file in the root folder containing a complete snapshot of all matches, scores, stats, and leaderboard rankings.

---

## ☁️ Deployment Guide (e.g., Render + Neon.tech)

If you need to redeploy this for a new sports fest:

1. **Database**: Use [Neon.tech](https://neon.tech/) for the database.
   * *Why Neon?* It has a reliable free tier that doesn't delete your database. More importantly, it supports IPv4 natively. Avoid standard Supabase free tier for this because it uses IPv6, which causes connection issues with free Render instances.
2. **Hosting**: Deploy the project as a **Web Service** on [Render.com](https://render.com/).
   * Connect your GitHub repository to Render.
   * **Build Command**: `npm run build`
   * **Start Command**: `npm run start`
   * **Environment Variables**: Add your `DATABASE_URL` and `SESSION_SECRET` in the Render dashboard's Environment tab.
3. The server will spin up, read the environment variables, automatically run the seeder, and go live!

---

*Good luck managing the General Championship! Keep this project updated and pass it on to the next batch!*
