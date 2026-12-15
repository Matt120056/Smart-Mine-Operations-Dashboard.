
/* ==========================================================
   index.js: the server (Final Submission)
   Part 4: the data lives in PostgreSQL.
   Keep the numbered sections. Commit after each one.
   ========================================================== */

/* 1. IMPORTS */

const express = require("express");
const db = require("./db");

/* 2. APP */

const app = express();

/* 3. MIDDLEWARE (the order matters: top to bottom) */

app.use(function (req, res, next) {
  console.log(req.method + " " + req.path);
  next();
});

app.use(express.static("public"));
app.use(express.json());

/* 4. DATA (Part 4: PostgreSQL replaces the temporary array) */

/* 5. ROUTES */

// GET: Return all sensors from PostgreSQL
app.get("/sensors", async function (req, res) {
  try {
    const result = await db.query(`
      SELECT
        id,
        sensor_id AS "sensorId",
        type,
        location,
        status,
        reading,
        needs_maintenance AS "needsMaintenance",
        description
      FROM sensors
      ORDER BY id;
    `);

    res.json(result.rows);
  } catch (error) {
    console.error("Could not load sensors:", error.message);

    res.status(500).json({
      message: "Could not load sensors. Please try again."
    });
  }
});

// POST: Add a new sensor (temporarily in-memory)
app.post("/sensors", function (req, res) {
  res.status(501).json({
    message: "Database insert is not connected yet."
  });
});

// DELETE: Remove a sensor (temporarily in-memory)
app.delete("/sensors/:id", function (req, res) {
  res.status(501).json({
    message: "Database delete is not connected yet."
  });
});

/* 6. START (the port comes from the environment, with a fallback) */

const PORT = process.env.PORT || 3000;

app.listen(PORT, function () {
  console.log("Server listening on port " + PORT);
});
