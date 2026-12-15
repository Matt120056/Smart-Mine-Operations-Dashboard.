
/* ==========================================================
   index.js: the server (Final Submission)
   Part 3: the data lives in an array.
   Part 4: you replace the array with PostgreSQL.
   Keep the numbered sections. Commit after each one.
   ========================================================== */

/* 1. IMPORTS */

const express = require("express");

/* 2. APP */

const app = express();

/* 3. MIDDLEWARE (the order matters: top to bottom) */

app.use(function (req, res, next) {
  console.log(req.method + " " + req.path);
  next();
});

app.use(express.static("public"));
app.use(express.json());

/* 4. DATA (Part 3 only: a temporary array. Part 4 replaces it) */

let items = [
  {
    id: 1,
    sensorId: "GAS-001",
    type: "Gas Levels",
    location: "North Tunnel",
    status: "Online",
    reading: 42.5,
    needsMaintenance: false,
    description: "Monitoring gas levels in the north tunnel."
  },
  {
    id: 2,
    sensorId: "TEMP-002",
    type: "Temperature",
    location: "Main Shaft",
    status: "Online",
    reading: 28.4,
    needsMaintenance: false,
    description: "Monitoring temperature in the main shaft."
  },
  {
    id: 3,
    sensorId: "AIR-003",
    type: "Air Quality",
    location: "Processing Area",
    status: "Online",
    reading: 65,
    needsMaintenance: true,
    description: "Air quality sensor flagged for maintenance."
  }
];

let nextId = 4;

/* 5. ROUTES */

// GET: Return all sensors
app.get("/sensors", function (req, res) {
  res.json(items);
});

// POST: Add a new sensor
app.post("/sensors", function (req, res) {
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

  if (sensorId.length > 10) {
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

  const newItem = {
    id: nextId,
    sensorId: sensorId.trim(),
    type: type.trim(),
    location: location.trim(),
    status: "Online",
    reading: numericReading,
    needsMaintenance: false,
    description: description.trim()
  };

  items.push(newItem);
  nextId++;

  res.status(201).json(newItem);
});

// DELETE: Remove a sensor
app.delete("/sensors/:id", function (req, res) {
  const id = Number(req.params.id);

  items = items.filter(function (item) {
    return item.id !== id;
  });

  res.status(204).send();
});

/* 6. START (the port comes from the environment, with a fallback) */

const PORT = process.env.PORT || 3000;

app.listen(PORT, function () {
  console.log("Server listening on port " + PORT);
});
