/* ==========================================================
   Home page script (Studio Project 1, Milestone 2)
   Shows the first three items from data.json.
   Copying buildCard from app.js is fine for now.
   ========================================================== */

/* 1. ELEMENTS */
const latestList = document.querySelector("#latest-list");
const latestStatus = document.querySelector("#latest-status");

let items = [];

/* 2. BUILD ONE CARD */
/* Each sensor type is measured in its own unit underground. */
function getUnit(type) {
  if (type === "Temperature") {
    return "°C";
  } else if (type === "Gas Levels") {
    return "ppm";
  } else if (type === "Vibration") {
    return "mm/s";
  } else if (type === "Pressure") {
    return "bar";
  } else if (type === "Air Quality") {
    return "AQI";
  }
  return "";
}

function buildCard(sensor) {
  const card = document.createElement("article");
  card.className = "card sensor-card";

  /* Header: sensor tag number and its status light */
  const header = document.createElement("div");
  header.className = "sensor-header";

  const title = document.createElement("h3");
  title.textContent = sensor.sensorId;

  const status = document.createElement("span");
  status.className = "tag";
  status.textContent = sensor.status;
  if (sensor.status === "Online") {
    status.classList.add("green");
  } else if (sensor.status === "Warning") {
    status.classList.add("orange");
  } else {
    status.classList.add("red");
  }

  header.appendChild(title);
  header.appendChild(status);

  /* Where it is installed and what it measures */
  const placement = document.createElement("p");
  placement.className = "sensor-placement";
  placement.textContent = sensor.location + " · " + sensor.type;

  /* The live reading, with its unit, or no signal when offline */
  const reading = document.createElement("p");
  reading.className = "sensor-reading";
  if (sensor.status === "Offline") {
    reading.textContent = "No signal";
  } else {
    reading.textContent = sensor.reading + " " + getUnit(sensor.type);
  }

  /* Maintenance state, in the words the shift crew uses */
  const maintenance = document.createElement("p");
  maintenance.className = "sensor-maintenance";
  if (sensor.needsMaintenance) {
    maintenance.textContent = "⚠ Maintenance required: flag for next shift";
    maintenance.classList.add("maintenance-due");
  } else {
    maintenance.textContent = "✓ Cleared for operation";
  }

  /* The field note from the crew */
  const note = document.createElement("p");
  note.className = "sensor-note";
  note.textContent = "Field note: " + sensor.description;

  card.appendChild(header);
  card.appendChild(placement);
  card.appendChild(reading);
  card.appendChild(maintenance);
  card.appendChild(note);

  return card;
}

function renderItems(list) {
  latestList.textContent = "";
  for (const sensor of list) {
    const li = document.createElement("li");
    li.appendChild(buildCard(sensor));
    latestList.appendChild(li);
  }
}

/* 3. LOAD AND SHOW THE FIRST THREE (use slice) */
async function loadItems() {
  try {
    latestStatus.textContent = "Scanning sensor network...";

    const response = await fetch("data.json");

    if (!response.ok) {
      latestStatus.textContent = "Lost contact with the sensor network (error " + response.status + "). Please try again later.";
      return;
    }

    items = await response.json();

    if (items.length === 0) {
      latestStatus.textContent = "No sensors are reporting from the mine site right now.";
      return;
    }

    latestStatus.textContent = "";
    renderItems(items.slice(0, 3));

  } catch (error) {
    latestStatus.textContent = "Lost contact with the sensor network. Check your connection and try again.";
  }
}

/* 4. START */
loadItems();