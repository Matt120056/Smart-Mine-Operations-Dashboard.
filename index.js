
/* ==========================================================
   index.js: the server (Final Submission)
   Part 4: the data lives in PostgreSQL.
   Keep the numbered sections. Commit after each one.
   ========================================================== */

/* 1. IMPORTS */

const express = require("express");
const db = require("./db");
const validateItem = require("./validateItem");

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

// POST: Add a new sensor to PostgreSQL
// POST: Add a new sensor to PostgreSQL
app.post("/sensors", async function (req, res) {
  const validationMessage = validateItem(req.body);

  if (validationMessage) {
    return res.status(400).json({
      message: validationMessage
    });
  }

  const body = req.body;
  const numericReading = Number(body.reading);

  try {
    const result = await db.query(
      `INSERT INTO sensors
        (sensor_id, type, location, reading, description)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING
         id,
         sensor_id AS "sensorId",
         type,
         location,
         status,
         reading,
         needs_maintenance AS "needsMaintenance",
         description`,
      [
        body.sensorId.trim(),
        body.type.trim(),
        body.location.trim(),
        numericReading,
        body.description.trim()
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Could not add sensor:", error.message);

    if (error.code === "23505") {
      return res.status(400).json({
        message: "That sensor ID already exists."
      });
    }

    res.status(500).json({
      message: "Could not add sensor. Please try again."
    });
  }
});


// DELETE: Remove a sensor (temporarily in-memory)
app.delete("/sensors/:id", async function (req, res) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return res.status(204).send();
  }

  try {
    await db.query(
      "DELETE FROM sensors WHERE id = $1",
      [id]
    );

    res.status(204).send();
  } catch (error) {
    console.error("Could not remove sensor:", error.message);

    res.status(500).json({
      message: "Could not remove sensor. Please try again."
    });
  }
});

/* 6. START (the port comes from the environment, with a fallback) */

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, function () {
  console.log("Server listening on port " + PORT);
  console.log("Server listening status:", server.listening);
});

server.on("close", function () {
  console.log("Express server has closed.");
});

server.on("error", function (error) {
  console.error("Express server error:", error);
});

