# GC Points Migration Fix

## Issue
The database migration failed because the `winner` and `runner_up` columns in the `gc_points` table need to be converted from `text` to `integer` type, but PostgreSQL can't automatically cast empty string values to integers.

## Solution

Run this SQL command directly in your PostgreSQL database:

```sql
-- Drop the gc_points table (it only has seeded data which will be recreated)
DROP TABLE IF EXISTS gc_points CASCADE;

-- Create gc_points table with correct schema
CREATE TABLE gc_points (
    id SERIAL PRIMARY KEY,
    rank INTEGER NOT NULL,
    department TEXT NOT NULL UNIQUE,
    winner INTEGER DEFAULT 0,
    runner_up INTEGER DEFAULT 0,
    total_points INTEGER DEFAULT 0
);
```

## Steps

1. Connect to your PostgreSQL database using psql or your database client:
   ```bash
   psql -U postgres -d championship_db
   # or use your database client UI
   ```

2. Copy and paste the SQL above into the database

3. Verify the table is created:
   ```sql
   \dt gc_points
   -- or
   SELECT * FROM gc_points;
   ```

4. Return to the terminal and run the migration again:
   ```bash
   npx drizzle-kit push
   ```

## Alternative: Using drizzle-kit directly

If you want to avoid manual SQL, you can:

1. Delete the gc_points table manually using your database client
2. Run: `npx drizzle-kit generate`
3. Run: `npx drizzle-kit push`

This will recreate the table with the correct schema and reseed it.

## Notes

- The existing data in gc_points (empty strings for winner/runnerUp) will be lost
- The table will be automatically reseeded on next app startup
- No existing user/match/sport data is affected - only GC Points is reset
