/* ==========================================================
   Core page script (Studio Project 1, Milestone 2)
   Fill in the sections in order. Commit after each one.
   Plain JavaScript only. const first. === always.
   Text from the file or from a visitor goes in with textContent.
   ========================================================== */

/* 1. ELEMENTS (all your const lines together; the ids must match your HTML) */
const sensorList = document.querySelector("#sensor-list");
const sensorMessage = document.querySelector("#sensor-message");
const searchInput = document.querySelector("#sensor-search");
const resultCount = document.querySelector("#result-count");

/* 2. STATE (the data lives here; the page is only a picture of it) */
let items = [];


/* 3. BUILD ONE CARD (createElement, textContent, appendChild) */
function buildSensorRow(sensor) {
   const row = document.createElement("tr");
 
   const idCell = document.createElement("td");
   idCell.textContent = sensor.sensorId;
 
   const typeCell = document.createElement("td");
   typeCell.textContent = sensor.type;
 
   const locationCell = document.createElement("td");
   locationCell.textContent = sensor.location;
 
   const statusCell = document.createElement("td");
   statusCell.textContent = sensor.status;
 
   row.appendChild(idCell);
   row.appendChild(typeCell);
   row.appendChild(locationCell);
   row.appendChild(statusCell);
 
   return row;
 }

/* 4. SHOW THE LIST (empty the list, then add one card per item) */
function showList(sensorItems) {
   sensorList.textContent = "";
 
   sensorItems.forEach(function(sensor) {
     const row = buildSensorRow(sensor);
     sensorList.appendChild(row);
   });
 }

/* 5. LOAD THE DATA (async function, fetch, response.ok, try/catch) */
async function loadData() {
   try {
     sensorMessage.textContent = "Loading sensor information...";
 
     const response = await fetch("data.json");
 
     if (!response.ok) {
       throw new Error("Could not load sensor information (status " + response.status + ").");
     }
 
     items = await response.json();
 
     if (items.length === 0) {
       sensorMessage.textContent = "No sensor records are currently available.";
       showList([]);
       return;
     }
 
     sensorMessage.textContent = "";
     showList(items);
 
   } catch (error) {
     sensorMessage.textContent = "Could not load sensor information. Please try again.";
     sensorList.textContent = "";
   }
 }

/* 6. FIND (filterItems: trim, lowercase, includes, count, no-match message) */
function filterItems() {
   const searchText = searchInput.value.trim().toLowerCase();
 
   const filteredItems = items.filter(function(sensor) {
     return sensor.sensorId.toLowerCase().includes(searchText) ||
       sensor.type.toLowerCase().includes(searchText);
   });
 
   showList(filteredItems);
 
   resultCount.textContent = "Showing " + filteredItems.length +
     " of " + items.length + " sensors.";
 
   if (filteredItems.length === 0) {
     sensorMessage.textContent =
       "No sensors match your search. Try another sensor ID or measurement type.";
   } else {
     sensorMessage.textContent = "";
   }
 }
 
 searchInput.addEventListener("input", filterItems);

/* 7. ADD (submit event, preventDefault, validate in order, push to items) */


/* 8. MARK AND TALLY (toggle the true/false field, rewrite the tally line) */


/* 9. START (call your load function once, at the bottom) */
