import "dotenv/config";
import fs from "fs";
import { db } from "../server/db";
import { matches, teams, cricketStats, pointsTable, gcPoints } from "@shared/schema";

async function runBackup() {
  console.log("Starting backup...");
  
  try {
    const allMatches = await db.select().from(matches);
    const allTeams = await db.select().from(teams);
    const allCricketStats = await db.select().from(cricketStats);
    const allPointsTable = await db.select().from(pointsTable);
    const allGcPoints = await db.select().from(gcPoints);

    const backupData = {
      timestamp: new Date().toISOString(),
      matches: allMatches,
      teams: allTeams,
      cricketStats: allCricketStats,
      pointsTable: allPointsTable,
      gcPoints: allGcPoints
    };

    fs.writeFileSync("backup.json", JSON.stringify(backupData, null, 2));
    console.log("✅ Backup saved successfully to backup.json");
    process.exit(0);
  } catch (error) {
    console.error("❌ Backup failed:", error);
    process.exit(1);
  }
}

runBackup();
