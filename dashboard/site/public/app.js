
/* ==========================================================
   Smart Mine Operations Dashboard
   Sensors page script
   Uses the Express API instead of data.json.
   ========================================================== */

/* 1. ELEMENTS */
const itemList = document.querySelector("#item-list");
const listStatus = document.querySelector("#list-status");
const searchForm = document.querySelector("#search-form");
const itemSearch = document.querySelector("#item-search");
const resultCount = document.querySelector("#result-count");
const noResults = document.querySelector("#no-results");
const tally = document.querySelector("#tally");
const addForm = document.querySelector("#add-form");
const sensorIdInput = document.querySelector("#sensor-id");
const sensorTypeInput = document.querySelector("#sensor-type");
const sensorLocationInput = document.querySelector("#sensor-location");
const sensorReadingInput = document.querySelector("#sensor-reading");
const sensorNoteInput = document.querySelector("#sensor-note");
const formMessage = document.querySelector("#form-message");

/* 2. STATE */
let items = [];

/* The API is served from the same Express server as the website. */
const API_URL = "/sensors";

/* 3. SENSOR UNIT */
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

/* 4. BUILD ONE SENSOR CARD */
function buildCard(sensor) {
  const card = document.createElement("article");
  card.className = "card sensor-card";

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

  const placement = document.createElement("p");
  placement.className = "sensor-placement";
  placement.textContent = sensor.location + " · " + sensor.type;

  const reading = document.createElement("p");
  reading.className = "sensor-reading";

  if (sensor.status === "Offline") {
    reading.textContent = "No signal";
  } else {
    reading.textContent = sensor.reading + " " + getUnit(sensor.type);
  }

  const maintenance = document.createElement("p");
  maintenance.className = "sensor-maintenance";

  if (sensor.needsMaintenance) {
    maintenance.textContent = "⚠ Maintenance required: flag for next shift";
    maintenance.classList.add("maintenance-due");
  } else {
    maintenance.textContent = "✓ Cleared for operation";
  }

  const note = document.createElement("p");
  note.className = "sensor-note";
  note.textContent = "Field note: " + sensor.description;

  /* Maintenance toggle.
     This is local for now. Permanent storage will be added
     when the maintenance API feature is implemented. */
  const markButton = document.createElement("button");
  markButton.type = "button";
  markButton.className = "mark-button";

  if (sensor.needsMaintenance) {
    markButton.textContent = "Clear flag";
    card.classList.add("flagged");
  } else {
    markButton.textContent = "Flag for maintenance";
  }

  markButton.addEventListener("click", function () {
    sensor.needsMaintenance = !sensor.needsMaintenance;
    filterItems(itemSearch.value);
    updateTally();
  });

  /* Remove sensor using DELETE /sensors/:id */
  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.className = "remove-button";
  removeButton.textContent = "Remove";

  removeButton.addEventListener("click", async function () {
    await removeSensor(sensor.id);
  });

  card.appendChild(header);
  card.appendChild(placement);
  card.appendChild(reading);
  card.appendChild(maintenance);
  card.appendChild(note);
  card.appendChild(markButton);
  card.appendChild(removeButton);

  return card;
}

/* 5. DISPLAY THE SENSOR LIST */
function renderItems(list) {
  itemList.textContent = "";

  for (const sensor of list) {
    const li = document.createElement("li");
    li.appendChild(buildCard(sensor));
    itemList.appendChild(li);
  }
}

/* 6. LOAD SENSORS FROM THE SERVER */
async function loadItems() {
  try {
    listStatus.textContent = "Loading sensors...";

    const response = await fetch(API_URL);

    if (!response.ok) {
      listStatus.textContent =
        "Could not load sensors. Please try again.";
      return;
    }

    items = await response.json();

    updateTally();

    listStatus.textContent = "";

    filterItems(itemSearch.value);

    if (items.length === 0) {
      listStatus.textContent = "No sensors have been registered yet.";
    }

  } catch (error) {
    listStatus.textContent =
      "Cannot connect to the server. Please check your connection and try again.";
  }
}

/* 7. SEARCH AND FILTER */
function filterItems(searchText) {
  const query = searchText.trim().toLowerCase();

  const matches = items.filter(function (sensor) {
    return sensor.sensorId.toLowerCase().includes(query) ||
      sensor.type.toLowerCase().includes(query);
  });

  renderItems(matches);

  resultCount.textContent =
    "Showing " + matches.length + " of " + items.length + " sensors.";

  if (matches.length === 0) {
    noResults.textContent =
      "No sensors match your search. Try a sensor ID like GAS-003 or a type like Vibration.";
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

/* 8. FORM VALIDATION */
function showFormError(message, field) {
  formMessage.textContent = message;
  field.focus();
}

/* 9. ADD A SENSOR USING POST /sensors */
addForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const sensorId = sensorIdInput.value.trim();
  const type = sensorTypeInput.value;
  const location = sensorLocationInput.value;
  const readingText = sensorReadingInput.value.trim();
  const description = sensorNoteInput.value.trim();

  if (sensorId === "") {
    showFormError("Enter a sensor ID, for example GAS-011.", sensorIdInput);
    return;
  }

  if (sensorId.length > 10) {
    showFormError("Keep the sensor ID to 10 characters or fewer.", sensorIdInput);
    return;
  }

  if (type === "") {
    showFormError("Choose what the sensor measures from the Sensor type list.", sensorTypeInput);
    return;
  }

  if (location === "") {
    showFormError("Choose the zone where the sensor is installed.", sensorLocationInput);
    return;
  }

  if (readingText === "") {
    showFormError("Enter the current reading, for example 72.5.", sensorReadingInput);
    return;
  }

  const reading = Number(readingText);

  if (Number.isNaN(reading)) {
    showFormError("The reading must be a number, for example 72.5.", sensorReadingInput);
    return;
  }

  if (reading < 0 || reading > 1000) {
    showFormError("The reading must be between 0 and 1000.", sensorReadingInput);
    return;
  }

  if (description === "") {
    showFormError("Add a short field note describing where the sensor is and what it watches.", sensorNoteInput);
    return;
  }

  /* These fields match the API specification.
     The server creates the id and default values. */
  const newSensor = {
    sensorId: sensorId,
    type: type,
    location: location,
    reading: reading,
    description: description
  };

  try {
    formMessage.textContent = "Saving sensor...";

    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newSensor)
    });

    if (!response.ok) {
      const errorData = await response.json();

      formMessage.textContent =
        errorData.message || "Could not save the sensor. Please try again.";

      return;
    }

    const savedSensor = await response.json();

    items.push(savedSensor);

    filterItems(itemSearch.value);
    updateTally();

    formMessage.textContent = "Sensor registered successfully.";

    addForm.reset();
    sensorIdInput.focus();

  } catch (error) {
    formMessage.textContent =
      "Cannot connect to the server. Please check your connection and try again.";
  }
});

/* 10. REMOVE A SENSOR USING DELETE /sensors/:id */
async function removeSensor(id) {
  try {
    const response = await fetch(API_URL + "/" + id, {
      method: "DELETE"
    });

    if (!response.ok) {
      formMessage.textContent =
        "Could not remove sensor. Please try again.";
      return;
    }

    items = items.filter(function (sensor) {
      return sensor.id !== id;
    });

    filterItems(itemSearch.value);
    updateTally();

    formMessage.textContent = "";

    if (items.length === 0) {
      listStatus.textContent = "No sensors have been registered yet.";
    }

  } catch (error) {
    formMessage.textContent =
      "Cannot connect to the server. Please check your connection and try again.";
  }
}

/* 11. UPDATE THE MAINTENANCE TALLY */
function updateTally() {
  let flagged = 0;

  for (const sensor of items) {
    if (sensor.needsMaintenance) {
      flagged = flagged + 1;
    }
  }

  tally.textContent =
    flagged + " of " + items.length + " sensors flagged for maintenance.";
}

/* 12. START THE PAGE */
loadItems();
