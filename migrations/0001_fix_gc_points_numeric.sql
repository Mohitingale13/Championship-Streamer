-- Drop the gc_points table and recreate it with correct schema
DROP TABLE IF EXISTS gc_points CASCADE;

CREATE TABLE gc_points (
    id SERIAL PRIMARY KEY,
    rank INTEGER NOT NULL,
    department TEXT NOT NULL UNIQUE,
    winner INTEGER DEFAULT 0,
    runner_up INTEGER DEFAULT 0,
    total_points INTEGER DEFAULT 0
);
