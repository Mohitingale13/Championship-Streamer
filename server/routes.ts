import type { Express, Response } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import session from "express-session";
import MemoryStore from "memorystore";

const SessionStore = MemoryStore(session);

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Session setup
  app.use(
    session({
      secret: process.env.SESSION_SECRET || "default_secret",
      resave: false,
      saveUninitialized: false,
      cookie: { maxAge: 86400000 },
      store: new SessionStore({ checkPeriod: 86400000 }),
    })
  );

  // SSE Connection Manager
  const sseClients = new Set<Response>();

  const heartbeatInterval = setInterval(() => {
    sseClients.forEach(client => {
      client.write(": heartbeat\n\n");
    });
  }, 30000);

  httpServer.on("close", () => clearInterval(heartbeatInterval));

  app.get("/api/live-scores", (req, res) => {
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.flushHeaders();

    sseClients.add(res);

    req.on("close", () => {
      sseClients.delete(res);
    });
  });

  const broadcastMatchUpdate = (match: any) => {
    const payload = JSON.stringify({ matchId: match.id, match });
    sseClients.forEach(client => {
      client.write(`event: match-updated\ndata: ${payload}\n\n`);
    });
  };

  // Auth Routes
  app.post(api.auth.login.path, async (req, res) => {
    const { username, password } = api.auth.login.input.parse(req.body);
    const admin = await storage.getAdminByUsername(username);
    
    if (!admin || admin.password !== password) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    
    // @ts-ignore
    req.session.userId = admin.id;
    res.json({ message: "Login successful", user: admin });
  });

  app.get("/api/me", async (req, res) => {
    // @ts-ignore
    if (!req.session.userId) {
      return res.status(401).json({ message: "Not authenticated" });
    }
    const adminUsername = process.env.ADMIN_USERNAME || "IT2026";
    const admin = await storage.getAdminByUsername(adminUsername);
    res.json(admin);
  });

  app.post(api.auth.logout.path, (req, res) => {
    req.session.destroy(() => {
      res.json({ message: "Logged out" });
    });
  });

  // Sports Routes
  app.get(api.sports.list.path, async (req, res) => {
    const sports = await storage.getSports();
    res.json(sports);
  });

  app.get(api.sports.get.path, async (req, res) => {
    const sport = await storage.getSport(Number(req.params.id));
    if (!sport) return res.status(404).json({ message: "Sport not found" });
    res.json(sport);
  });

  // Matches Routes
  app.get(api.matches.list.path, async (req, res) => {
    const sportId = req.query.sportId ? Number(req.query.sportId) : undefined;
    const status = req.query.status as string | undefined;
    const matches = await storage.getMatches(sportId, status);
    res.json(matches);
  });

  app.post(api.matches.create.path, async (req, res) => {
    try {
      const matchData = {
        ...req.body,
        date: req.body.date ? new Date(req.body.date) : new Date(),
        scoreA: req.body.scoreA || "0",
        scoreB: req.body.scoreB || "0",
        status: req.body.status || "upcoming",
      };
      
      if (isNaN(matchData.date.getTime())) {
        return res.status(400).json({ message: "Invalid date format" });
      }

      const match = await storage.createMatch(matchData);
      res.status(201).json(match);
    } catch (e) {
      console.error("Match creation error:", e);
      res.status(400).json({ message: "Invalid match data: " + (e instanceof Error ? e.message : String(e)) });
    }
  });

  app.put(api.matches.update.path, async (req, res) => {
    try {
      const updateData = { ...req.body };
      if (updateData.date) {
        updateData.date = new Date(updateData.date);
      }
      const match = await storage.updateMatch(Number(req.params.id), updateData);
      
      // Broadcast the updated match via SSE
      broadcastMatchUpdate(match);

      res.json(match);
    } catch (e) {
      console.error("Match update error:", e);
      res.status(400).json({ message: "Invalid update data" });
    }
  });

  app.delete(api.matches.delete.path, async (req, res) => {
    await storage.deleteMatch(Number(req.params.id));
    res.status(204).send();
  });

  // Teams Routes
  app.get(api.teams.list.path, async (req, res) => {
    const sportId = req.query.sportId ? Number(req.query.sportId) : undefined;
    const teams = await storage.getTeams(sportId);
    res.json(teams);
  });

  app.post(api.teams.create.path, async (req, res) => {
    const team = await storage.createTeam(req.body);
    res.status(201).json(team);
  });

  app.put(api.teams.update.path, async (req, res) => {
    const team = await storage.updateTeam(Number(req.params.id), req.body);
    res.json(team);
  });

  app.delete(api.teams.delete.path, async (req, res) => {
    await storage.deleteTeam(Number(req.params.id));
    res.status(204).send();
  });

  // Cricket Stats Routes
  app.get(api.cricket.stats.path, async (req, res) => {
    const stats = await storage.getCricketStats();
    res.json(stats);
  });

  app.post(api.cricket.updateStats.path, async (req, res) => {
    const stat = await storage.updateCricketStat(req.body);
    res.json(stat);
  });

  // Points Table Routes
  app.get(api.points.list.path, async (req, res) => {
    const entries = await storage.getPointsTable(Number(req.params.sportId));
    res.json(entries);
  });

  app.post(api.points.update.path, async (req, res) => {
    const entry = await storage.updatePointsEntry(req.body);
    res.json(entry);
  });

  // GC Points Routes
  app.get(api.gcPoints.list.path, async (req, res) => {
    const entries = await storage.getGCPoints();
    res.json(entries);
  });

  app.post(api.gcPoints.create.path, async (req, res) => {
    try {
      const entry = api.gcPoints.create.input.parse(req.body);
      const created = await storage.createGCPoints(entry);
      res.status(201).json(created);
    } catch (e) {
      res.status(400).json({ message: "Invalid GC Points data" });
    }
  });

  app.put(api.gcPoints.update.path, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const entry = api.gcPoints.update.input.parse(req.body);
      const updated = await storage.updateGCPoints(id, entry);
      res.json(updated);
    } catch (e) {
      res.status(400).json({ message: "Invalid GC Points data" });
    }
  });

  app.delete(api.gcPoints.delete.path, async (req, res) => {
    const id = Number(req.params.id);
    await storage.deleteGCPoints(id);
    res.status(204).send();
  });

  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  // Seed Admin
  const adminUsername = process.env.ADMIN_USERNAME || "IT2026";
  const adminPassword = process.env.ADMIN_PASSWORD || "passport";
  const admin = await storage.getAdminByUsername(adminUsername);
  if (!admin) {
    await storage.createAdmin({ username: adminUsername, password: adminPassword });
    console.log("Admin seeded");
  }

  // Seed Sports
  const sportsList = [
    "Cricket", "Volleyball", "Basketball", "Football", "Kabaddi",
    "Kho-Kho", "Badminton", "Chess", "Carrom", "Table Tennis"
  ];
  
  const existingSports = await storage.getSports();
  if (existingSports.length === 0) {
    for (const name of sportsList) {
      await storage.createSport({ name, icon: name.toLowerCase() });
    }
    console.log("Sports seeded");
  }

  // Seed GC Points
  const existingGCPoints = await storage.getGCPoints();
  if (existingGCPoints.length === 0) {
    const departments = [
      "AIDS Engineering",
      "Civil Engineering",
      "Computer Engineering",
      "Electrical Engineering",
      "ENTC Engineering",
      "Information Technology",
      "Mechanical Engineering",
      "Mechatronics Engineering",
    ];

    for (let i = 0; i < departments.length; i++) {
      await storage.createGCPoints({
        rank: i + 1,
        department: departments[i],
        winner: 0,
        runnerUp: 0,
        totalPoints: 0,
      });
    }
    console.log("GC Points seeded");
  }
}
