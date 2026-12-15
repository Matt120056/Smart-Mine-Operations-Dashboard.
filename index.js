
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

// POST: Add a new sensor to PostgreSQL
app.post("/sensors", async function (req, res) {
  const body = req.body || {};

  const sensorId = body.sensorId;
  const type = body.type;
  const location = body.location;
  const reading = body.reading;
  const description = body.description;

  if (typeof sensorId !== "string" || sensorId.trim() === "") {
    return res.status(400).json({
      message: "Enter a sensor ID, for example GAS-011."
    });
  }

  if (sensorId.trim().length > 10) {
    return res.status(400).json({
      message: "Keep the sensor ID to 10 characters or fewer."
    });
  }

  if (typeof type !== "string" || type.trim() === "") {
    return res.status(400).json({
      message: "Choose what the sensor measures from the Sensor type list."
    });
  }

  if (typeof location !== "string" || location.trim() === "") {
    return res.status(400).json({
      message: "Choose the zone where the sensor is installed."
    });
  }

  if (reading === undefined || reading === null || reading === "") {
    return res.status(400).json({
      message: "Enter the current reading, for example 72.5."
    });
  }

  const numericReading = Number(reading);

  if (!Number.isFinite(numericReading)) {
    return res.status(400).json({
      message: "The reading must be a number, for example 72.5."
    });
  }

  if (numericReading < 0 || numericReading > 1000) {
    return res.status(400).json({
      message: "The reading must be between 0 and 1000."
    });
  }

  if (typeof description !== "string" || description.trim() === "") {
    return res.status(400).json({
      message: "Add a short field note describing where the sensor is and what it watches."
    });
  }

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
        sensorId.trim(),
        type.trim(),
        location.trim(),
        numericReading,
        description.trim()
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

