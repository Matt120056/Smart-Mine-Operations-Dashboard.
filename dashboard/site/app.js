/* ==========================================================
   Core page script (Studio Project 1, Milestone 2)
   Fill in the sections in order. Commit after each one.
   Plain JavaScript only. const first. === always.
   Text from the file or from a visitor goes in with textContent.
   ========================================================== */

/* 1. ELEMENTS (all your const lines together; the ids must match your HTML) */
const itemList = document.querySelector("#item-list");
const listStatus = document.querySelector("#list-status");
const searchForm = document.querySelector("#search-form");
const itemSearch = document.querySelector("#item-search");
const resultCount = document.querySelector("#result-count");
const noResults = document.querySelector("#no-results");

/* 2. STATE (the data lives here; the page is only a picture of it) */
let items = [];

/* 3. BUILD ONE CARD (createElement, textContent, appendChild) */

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

/* 4. SHOW THE LIST (empty the list, then add one card per item) */
function renderItems(list) {
  itemList.textContent = "";
  for (const sensor of list) {
    const li = document.createElement("li");
    li.appendChild(buildCard(sensor));
    itemList.appendChild(li);
  }
}

/* 5. LOAD THE DATA (async function, fetch, response.ok, try/catch) */
async function loadItems() {
  try {
    listStatus.textContent = "Scanning sensor network...";

    const response = await fetch("data.json");

    if (!response.ok) {
      listStatus.textContent = "Lost contact with the sensor network (error " + response.status + "). Please try again later.";
      return;
    }

    items = await response.json();

    if (items.length === 0) {
      listStatus.textContent = "No sensors are reporting from the mine site right now.";
      return;
    }

    listStatus.textContent = "";
    filterItems(itemSearch.value);

  } catch (error) {
    listStatus.textContent = "Lost contact with the sensor network. Check your connection and try again.";
  }
}

/* 6. FIND (filterItems: trim, lowercase, includes, count, no-match message) */
function filterItems(searchText) {
  const query = searchText.trim().toLowerCase();

  const matches = items.filter(function (sensor) {
    return sensor.sensorId.toLowerCase().includes(query) ||
      sensor.type.toLowerCase().includes(query);
  });

  renderItems(matches);
  resultCount.textContent = "Showing " + matches.length + " of " + items.length + " sensors.";

  if (matches.length === 0) {
    noResults.textContent = "No sensors match your search. Try a sensor ID like GAS-003 or a type like Vibration.";
    noResults.classList.remove("hidden");
  } else {
    noResults.textContent = "";
    noResults.classList.add("hidden");
  }
}

itemSearch.addEventListener("input", function () {
  filterItems(itemSearch.value);
});

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();
  filterItems(itemSearch.value);
});

/* 7. ADD (submit event, preventDefault, validate in order, push to items) */


/* 8. MARK AND TALLY (toggle the true/false field, rewrite the tally line) */


/* 9. START (call your load function once, at the bottom) */
loadItems();