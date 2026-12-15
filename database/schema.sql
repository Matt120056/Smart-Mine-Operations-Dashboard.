-- schema.sql: the shape of your data. Run it ONCE against an empty database.
-- Write one column for each field of your items, from the table in notebook 1.2.
-- Every table needs a primary key. Add NOT NULL and DEFAULT where your plan says so.

-- Example from a different project (do not copy it):
--
-- CREATE TABLE books (
--   id      SERIAL PRIMARY KEY,
--   title   TEXT    NOT NULL,
--   pages   INTEGER NOT NULL,
--   read    BOOLEAN NOT NULL DEFAULT false
-- );

-- YOUR CODE

CREATE TABLE sensors (
    id SERIAL PRIMARY KEY,
    sensor_id TEXT NOT NULL UNIQUE,
    type TEXT NOT NULL,
    location TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Online',
    reading DOUBLE PRECISION NOT NULL CHECK (reading >= 0 AND reading <= 1000),
    needs_maintenance BOOLEAN NOT NULL DEFAULT false,
    description TEXT NOT NULL
);



