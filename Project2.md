# Studio Project 1, Milestone 2: Project Notebook

> **How to use this notebook.** Replace every line that says `YOUR ANSWER HERE` (and delete the grey instruction lines that start with `>`) with your own work. Keep the headings. Commit after each part. Do not leave any instruction text in your final version. Save this file in the root of your repository as `notebook-m2.md`.

**Student name:** Matt Pheaton
**GitHub username:** Matt120056
**Project name:** Smart mining dashboard

> This notebook is my own individual work. I wrote my own plan, data, code, tests and reflections.

---

## Part 0: Set Up and Adapt Your Issues

**Repository link:** https://github.com/Matt120056/Smart-Mine-Operations-Dashboard..git

```text
(git log --oneline | wc -l   and   git tag   from step 0.1)

(base) ➜  aa1-A00305272 git:(main) git log --oneline | wc -l
      40

Git tag
V1.0.0
v0.1.0
```

### 0.3 Live Server

- **The address bar of my page when opened with Live Server:** http://127.0.0.1:5500/dashboard/index.html

### 0.4 My three features

> Each of your Issues #3, #4 and #5 becomes one browser-only feature: **Show** (load and display a list from `data.json`), **Find** (live search), **Add** (validated form, then mark and tally). Edit each issue on GitHub with a new, specific title. The "Done when" checklist comes at the end of Part 1.

| Issue | Feature title (as edited on GitHub) | Kind (Show, Find or Add) | Success criterion from Milestone 1 it serves |
|---|---|---|---|
| #3 | Sensor readings from data.json | Show | 1. An operator can see the status of every sensor on one page within 3 seconds of opening it. |
| #4 | Search sensors by name and category | Find | 2. A supervisor can find a specific sensor by its ID or type in under 10 seconds. |
| #5 | New sensor records using validated form | Add | 3. A technician can register a new sensor or flag one for maintenance in under one minute, and the change is kept. |

**Did any of my Milestone 1 Must-haves need a server (log in, save forever, send email)? What did I do with it?** as of right now none were needed | None of my three Must-haves needed a server, since showing, searching and adding sensors can all be done in the browser. The only part that would need one is keeping new sensors and maintenance flags after a reload, so I left that for the server milestone and made it one of my three open issues.
---

## Part 1: Plan the Behaviour

### 1.1 Show spec

| Question | My answer |
|---|---|
| Which pages show data, and which part of the page | The Sensors page (sensors.html) displays all sensor records loaded from data.json. The Home page (index.html) displays the first three sensor records as a preview. |
| Fields of each card, in wireframe order | The fields appear in this order: Sensor ID, Measurement Type, Location, Current Reading


Maintenance Status |
| Loading message (exact text) | Loading Sensor Information... |
| Message if the file cannot be loaded (exact text) | Could not load sensor information. Please try again. |
| Empty-list message (exact text) | Could not load sensor information (status [status code]). |
| How many cards the home page shows | The Home page displays the first three sensor records. |

### 1.2 Find spec

| Question | My answer |
|---|---|
| Fields the search looks at (at least two) | The search checks the Sensor ID and Measurement Type fields. |
| What must NOT matter (capitals, extra spaces) | Capital letters and spaces before or after the search text must not affect the results. |
| Count line, in my own words (pattern with numbers) | Showing X of Y sensors.
X represents the number of matching sensors, and Y represents the total number of sensors. |
| No-match message (exact text) | No sensors match your search. Try another sensor ID or measurement type. |
| When the filter runs (events, and once after the data arrives) | The filter runs every time the visitor types a character into the search box. It also runs again immediately after the sensor data finishes loading. |

### 1.3 Add spec

> List the fields in the same order as the form. Validate in this order and stop at the first problem. Write the exact message now, and use it exactly in the code.

| # | Field | Control type | Rule | Exact message |
|---|---|---|---|---|
| 1 | Sensor ID | Text input (`type="text"`) | Not empty after `trim()` | Enter a sensor ID, for example GAS-011. |
| 1 | Sensor ID | Text input (`type="text"`) | 10 characters or fewer | Keep the sensor ID to 10 characters or fewer. |
| 2 | Measurement Type | Dropdown (`select`) | A type must be chosen (not "Choose a type") | Choose what the sensor measures from the Sensor type list. |
| 3 | Location | Dropdown (`select`) | A zone must be chosen (not "Choose a zone") | Choose the zone where the sensor is installed. |
| 4 | Current Reading | Text input (`type="text"`, `inputmode="decimal"`) | Not empty after `trim()` | Enter the current reading, for example 72.5. |
| 4 | Current Reading | Text input (`type="text"`, `inputmode="decimal"`) | Must be a number (`Number()` is not `NaN`) | The reading must be a number, for example 72.5. |
| 4 | Current Reading | Text input (`type="text"`, `inputmode="decimal"`) | Between 0 and 1000 | The reading must be between 0 and 1000. |
| 5 | Field Note | Textarea | Not empty after `trim()` | Add a short field note describing where the sensor is and what it watches. |

- **What a good add does (list every change on the page):** Clears the previous form error message.

Creates a new sensor record with a unique ID.

Adds the new sensor to the sensor records array.

Displays the new sensor if it matches the current search.

Clears the form fields.

Moves the cursor back to the first form field.

Updates the result count.

Updates the maintenance tally.
- **The mark state (what the true/false field means, and the words for each state):** The needsMaintenance field will be a true/false value.

true = Requires Maintenance

false = Operational

Visitors can change this status using a button on each sensor card.

- **Tally line (pattern):** X of Y sensors require maintenance.

X represents the number of sensors requiring maintenance, and Y represents the total number of sensors.

### 1.4 Test plan

> At least five tests per feature, written BEFORE the code. Keep the same numbering when you run them in Part 6.

| ID | Feature | Do this | You should see |
|---|---|---|---|
| S1 | Show | open sensors page | All sensor records load from data.json. |
| S2 | Show | open the home page | Only the first three sensor records appear. |
| S3 | Show | open a page while the data is loading | Loading sensor information... appears. |
| S4 | Show | Temporarily rename data.json and reload | A friendly error message appears. |
| S5 | Show | Temporarily use an empty JSON array. | No sensor records are currently available. |
| F1 | Find | Search for an existing sensor ID. | The matching sensor appears. |
| F2 | Find | Search using capital letters. | Matching results still appear. |
| F3 | Find | Search with spaces before and after a sensor ID. | Matching results still appear. |
| F4 | Find | Search for a measurement type. | Sensors with that measurement type appear. |
| F5 | Find | Search for random text that does not exist. | No-match message appears and count shows zero. |
| A1 | Add | Submit the form with all fields empty. | The first validation error appears and no record is added. |
| A2 | Add | Enter spaces in a required text field. | Validation rejects the field. |
| A3 | Add | Enter an invalid reading. | An appropriate validation message appears. |
| A4 | Add | Submit a valid sensor record. | A new sensor card appears and the form resets. |
| A5 | Add | Mark a sensor as requiring maintenance, then mark it operational again. | The maintenance tally increases and decreases correctly. |

### 1.5 "Done when" checklists

> Three checks for each issue, copied from your test plan. Paste what you wrote on GitHub.

| Issue | "Done when" (three checks, with test ids) |
|---|---|
| #3 | 	S1: All sensor records load from data.json. S2: Home page displays only the first three sensors. S4: A friendly error appears when data.json cannot be loaded. |
| #4 | F1: Searching an existing sensor ID shows the matching sensor. F3: Searching with extra spaces still finds matching sensors. F5: Searching for something that does not exist displays the no-results message. |
| #5 | A1: Empty form submissions are rejected with a validation message. A4: A valid sensor record is added and the form resets. A5: The maintenance status can be changed and the tally updates correctly. |

---

## Part 2: The Data File

### 2.2 My data.json

> Paste the whole file. 8 to 12 items. Note which item has the tricky text and which has the long text.

```json
[
  {
    "id": 1,
    "sensorId": "TMP-001",
    "type": "Temperature",
    "location": "Zone A",
    "status": "Online",
    "reading": 78.5,
    "needsMaintenance": false,
    "description": "Monitors temperature levels near the main processing equipment."
  },
  {
    "id": 2,
    "sensorId": "AIR-002",
    "type": "Air Quality",
    "location": "Zone B",
    "status": "Online",
    "reading": 92,
    "needsMaintenance": false,
    "description": "Measures air quality and ventilation conditions in the underground work area."
  },
  {
    "id": 3,
    "sensorId": "GAS-003",
    "type": "Gas Levels",
    "location": "Zone B",
    "status": "Warning",
    "reading": 65.4,
    "needsMaintenance": true,
    "description": "Monitors gas concentration near the underground drilling area."
  },
  {
    "id": 4,
    "sensorId": "VIB-004",
    "type": "Vibration",
    "location": "Zone C",
    "status": "Online",
    "reading": 4.2,
    "needsMaintenance": false,
    "description": "Tracks vibration levels around heavy mining machinery."
  },
  {
    "id": 5,
    "sensorId": "PRS-005",
    "type": "Pressure",
    "location": "Zone A",
    "status": "Online",
    "reading": 105.6,
    "needsMaintenance": false,
    "description": "Measures hydraulic pressure in the main equipment system."
  },
  {
    "id": 6,
    "sensorId": "TMP-006",
    "type": "Temperature",
    "location": "Zone D",
    "status": "Warning",
    "reading": 91.8,
    "needsMaintenance": true,
    "description": "Measures heat levels near the mine ventilation system."
  },
  {
    "id": 7,
    "sensorId": "AIR-007",
    "type": "Air Quality",
    "location": "Zone C",
    "status": "Online",
    "reading": 88.3,
    "needsMaintenance": false,
    "description": "Checks air conditions in the equipment maintenance workshop."
  },
  {
    "id": 8,
    "sensorId": "GAS-008",
    "type": "Gas Levels",
    "location": "Zone D",
    "status": "Offline",
    "reading": 0,
    "needsMaintenance": true,
    "description": "Gas monitoring sensor located near the eastern underground access tunnel."
  },
  {
    "id": 9,
    "sensorId": "VIB-009",
    "type": "Vibration",
    "location": "Zone E",
    "status": "Warning",
    "reading": 7.8,
    "needsMaintenance": true,
    "description": "The operator reported that the machine has been producing unusual vibration during operation. Further inspection is recommended before the next scheduled shift."
  },
  {
    "id": 10,
    "sensorId": "TMP-010",
    "type": "Temperature",
    "location": "Zone F",
    "status": "Online",
    "reading": 72.4,
    "needsMaintenance": false,
    "description": "The maintenance supervisor said the sensor was installed after last year's inspection. Its label reads Nana's \"famous\" temperature monitor & ventilation tracker, and it continues to provide regular readings."
  }
]
```

- **Fields, and what each one holds (one line each):** id: A unique numeric number assigned to each sensor record.



sensorId: The sensor's unique label, such as TMP-001 or GAS-003.



type: The type of measurement the sensor records, such as Temperature or Air Quality.



location: The mine zone where the sensor is installed.



status: The sensor's current status, such as Online, Warning, or Offline.



reading: The sensor's current numeric measurement.



needsMaintenance: A Boolean (true or false) showing whether the sensor requires maintenance.



description: Additional information about the sensor, including maintenance notes or details.
- **Which M1 data detail each field comes from:** id: A new numeric identifier added for Milestone 2 because each record needs a unique ID.



sensorId: Comes from the Sensor ID column in the Milestone 1 sensor table.



type: Comes from the Type column in the Milestone 1 sensor table.



location: Comes from the Location column in the Milestone 1 sensor table.



status: Comes from the Status column in the Milestone 1 sensor table.



reading: A new numeric measurement added for Milestone 2; it was not shown in the original Milestone 1 table.



needsMaintenance: A new true/false field added for Milestone 2 to support the maintenance toggle and tally.



description: New supporting text added for Milestone 2
- **Tricky-text item (id) and long-text item (id):** Tricky-text item: ID 10 — includes an apostrophe, double quotation marks, and an ampersand in its description.



Long-text item: ID 9 — includes a detailed maintenance description longer than 150 characters.
- **Which of my Milestone 1 form controls are NOT fields of an item, and why:** The Milestone 1 Sensors page I shared earlier contained a static sensor table, not an input form. It had no form controls to identify. The table columns (Sensor ID, Type, Location, and Status) became fields in each sensor record. The id, reading, needsMaintenance, and description fields were added for Milestone 2 to meet the project requirements.

### 2.3 Console proof

```text
(JSON.parse('[{"id": 1,}]')   the exact error message)
VM74:1 Uncaught SyntaxError: Expected double-quoted property name in JSON at position 10 (line 1 column 11) (at VM74:1:11)
    at JSON.parse (<anonymous>)
    at <anonymous>:1:6
```
```text
(JSON.parse('[{"id": 1}]')   the result)
0: {id: 1}
length: 1
```

**What is wrong with `[{"id": 1,}]`, and why would the same mistake in `data.json` break the page?** The problem with [{"id": 1,}] is the extra comma after 1. JSON does not allow a trailing comma before a closing bracket or brace, so the data is invalid and JSON.parse() produces a syntax error. If the same mistake appeared in data.json, the browser would not be able to parse the sensor records. The JavaScript fetch() code would fail when trying to read the JSON, meaning the sensors would not load and the page would need to display its error message.

### 2.4 Network panel proof

- **Request method:** GET
- **Status code:** 200 OK
- **Content-Type:** application/json
- **Size and time:** 2857 | 5.88ms

---

## Part 3: Show It (fetch and render)

### 3.1 My code

```js

/* ==========================================================
   Core page script (Studio Project 1, Milestone 2)
   Fill in the sections in order. Commit after each one.
   Plain JavaScript only. const first. === always.
   Text from the file or from a visitor goes in with textContent.
   ========================================================== */

/* 1. ELEMENTS (all your const lines together; the ids must match your HTML) */
const itemList = document.querySelector("#item-list");
const listStatus = document.querySelector("#list-status");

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
      throw new Error("Could not load sensor information (status " + response.status + ").");
    }

    items = await response.json();

    if (items.length === 0) {
      listStatus.textContent = "No sensors are reporting from the mine site right now.";
      return;
    }

    listStatus.textContent = "";
    renderItems(items);

  } catch (error) {
    listStatus.textContent = "Lost contact with the sensor network. Check your connection and try again.";
  }
}

/* 6. FIND (filterItems: trim, lowercase, includes, count, no-match message) */


/* 7. ADD (submit event, preventDefault, validate in order, push to items) */


/* 8. MARK AND TALLY (toggle the true/false field, rewrite the tally line) */


/* 9. START (call your load function once, at the bottom) */
loadItems();


```

### 3.2 Home page code

```js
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
```

### 3.3 Live Server or file://

- **The Console message when I opened the core page by double-clicking it (file://):** Access to fetch at 'file:///Users/mattpheaton/aa1-A00305272/dashboard/site/data.json' from origin 'null' has been blocked by CORS policy: Cross origin requests are only supported for protocol schemes: chrome, chrome-extension, chrome-untrusted, data, http, https, isolated-app.

GET file:///Users/mattpheaton/aa1-A00305272/dashboard/site/data.json net::ERR_FAILED

The page showed: "Lost contact with the sensor network. Check your connection and try again."

### 3.4 Console proof

```text
(document.querySelectorAll("#item-list article").length) 10
```
```text
(the message I see when the path is wrong, for example "dta.json") Lost contact with the sensor network (error 404). Please try again later.
```
```text
(the message I see when data.json has a trailing comma) Lost contact with the sensor network. Check your connection and try again. (the JSON couldn't be read, so catch ran)
```
```text
(the message I see when data.json is []  ) No sensors are reporting from the mine site right now.
```

### 3.5 Breakpoint

- **Where I put the breakpoint (file and line):** the file would be app.js and the line is right below the other breakpoint at line 100
- **One sentence on what I saw in the Scope panel and what it told me:** sensor was the TMP-001 object with all its fields, and list was an Array(10), which showed me the data had arrived and the loop runs once for each sensor.

### 3.6 Explain

- **Why does `fetch()` not reject on a 404, and what do I check instead?** fetch() only rejects when no response comes back at all, because when the network is down or the browser blocks the request (like with file://) that 404 is still a complete response from the server as we learned in class, its just that it carries bad news instead of that good news we like to see
- **Why are there two `await` lines (fetch and `.json()`)?** The first await fetch("data.json") waits for the response to start arriving, with its status and headers. The body may still be downloading. The second await response.json() waits for the whole body and turns the text into a JavaScript array of sensors. Both steps take time, so both return a Promise that I have to wait for.
- **What did I see on Slow 3G, and why did the page not freeze?** On Slow 3G, "Scanning sensor network..." stayed on screen for a few seconds before the sensor cards appeared. The page didn't freeze because await only pauses my loadItems function. The browser keeps running everything else, so I could still scroll and click the sidebar while the file downloaded.

```text
(git log v0.1.0..HEAD --oneline | wc -l   after the merge of feature/show-items: expect about 12)

(base) ➜  aa1-A00305272 git:(main) ✗ git log v0.1.0..HEAD --oneline | wc -l
      26
```

---

## Part 4: Find It (live filter)

### 4.1 My code

```js
      <div class="card">
        <h3>SENSOR LIST</h3>
        <form id="search-form" class="search-area" action="/search" method="get">
          <label for="item-search">Find a sensor</label>
          <input type="search" id="item-search" name="q" placeholder="Sensor ID or type, e.g. GAS or Vibration">
          <button type="submit">Search</button>
        </form>
        <p id="result-count" aria-live="polite"></p>
        <p id="no-results" class="hidden" aria-live="polite"></p>

        <p id="list-status" aria-live="polite"></p>
        <ul id="item-list" class="card-list"></ul>
      </div>
```

### 4.2 Console proof

```text
(document.querySelector("#result-count").textContent   on load, after one search, after a nonsense search) 
on load it showed: 'Showing 10 of 10 sensors.' | After "gas" search: 'Showing 2 of 10 sensors.' | nonsense: 'Showing 0 of 10 sensors.'
```
```text
(document.querySelector("#no-results").classList.contains("hidden")   for the same three moments) 
on load: true | After searching "gas": true | searching "a7c128": false
```

### 4.3 Explain

- **Why does an empty search box show every item?** An empty search becomes `""` after `trim()`, and an empty string is found inside every string, so `"gas-003".includes("")` is `true`. Every sensor matches, and the count says "Showing 10 of 10 sensors."
- **Why do I filter the `items` array and not the cards on the page?** The `items` array is the real data, and the cards are only a picture of it. If I hid cards on the page, each new search would have to work on cards that might already be hidden, and the count could be wrong. Filtering the array and redrawing with `renderItems` keeps the page matching the data every time.
- **Why is `filterItems` called again inside `loadItems`?** When the script first runs, `data.json` hasn't arrived yet, so `items` is empty and the count would say "Showing 0 of 0 sensors." Calling `filterItems(itemSearch.value)` inside `loadItems`, after `items = await response.json()`, draws the list and a true count once the data exists. It also respects anything the visitor already typed while the file was loading.

```text
(git log v0.1.0..HEAD --oneline | wc -l   after the merge of feature/find-items: expect about 18)
(base) ➜  aa1-A00305272 git:(feature/find-items) ✗ git log v0.1.0..HEAD --oneline | wc -l
      32
```

### 4.4 Pace check

```text
(git log v0.1.0..HEAD --format='%ad' --date=short | sort -u | wc -l   halfway: you need at least two days now)
(base) ➜  aa1-A00305272 git:(feature/find-items) ✗ git log v0.1.0..HEAD --format='%ad' --date=short | sort -u | wc -l 
       3
```

---

## Part 5: Add It (validated form, mark and tally)

### 5.1 My code

```js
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
const tally = document.querySelector("#tally");
const addForm = document.querySelector("#add-form");
const sensorIdInput = document.querySelector("#sensor-id");
const sensorTypeInput = document.querySelector("#sensor-type");
const sensorLocationInput = document.querySelector("#sensor-location");
const sensorReadingInput = document.querySelector("#sensor-reading");
const sensorNoteInput = document.querySelector("#sensor-note");
const formMessage = document.querySelector("#form-message");

/* 2. STATE (the data lives here; the page is only a picture of it) */
let items = [];
let nextId = 1;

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

  /* Mark button: flips needsMaintenance in the items array, then redraws */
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

  card.appendChild(header);
  card.appendChild(placement);
  card.appendChild(reading);
  card.appendChild(maintenance);
  card.appendChild(note);
  card.appendChild(markButton);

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
    setNextId();
    updateTally();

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

/* One more than the biggest id in the file, so every new sensor gets a new id */
function setNextId() {
  let biggest = 0;
  for (const sensor of items) {
    if (sensor.id > biggest) {
      biggest = sensor.id;
    }
  }
  nextId = biggest + 1;
}

/* Show the first problem only, and put the cursor in that field */
function showFormError(message, field) {
  formMessage.textContent = message;
  field.focus();
}

addForm.addEventListener("submit", function (event) {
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

  /* Same shape as the records in data.json */
  const newSensor = {
    id: nextId,
    sensorId: sensorId,
    type: type,
    location: location,
    status: "Online",
    reading: reading,
    needsMaintenance: false,
    description: description
  };
  nextId = nextId + 1;

  items.push(newSensor);
  filterItems(itemSearch.value);

  formMessage.textContent = "";
  addForm.reset();
  sensorIdInput.focus();
  updateTally();
});


/* 8. MARK AND TALLY (toggle the true/false field, rewrite the tally line) */
function updateTally() {
  let flagged = 0;
  for (const sensor of items) {
    if (sensor.needsMaintenance) {
      flagged = flagged + 1;
    }
  }
  tally.textContent = flagged + " of " + items.length + " sensors flagged for maintenance.";
}


/* 9. START (call your load function once, at the bottom) */
loadItems();
```

### 5.2 Console proof

```text
(document.querySelector("#form-message").textContent   after each refused input in tests A1 to A4)
A1 (all fields empty): 'Enter a sensor ID, for example GAS-011.'
A2 (reading "abc"): 'The reading must be a number, for example 72.5.'
A3 (reading of only spaces): 'Enter the current reading, for example 72.5.'
A4 (reading 2000): 'The reading must be between 0 and 1000.'
```
```text
(document.querySelector("#item-list").textContent.trim()   after my own good add, and after the <b>Ana</b> add)
After my good add (GAS-011, Gas Levels, Zone B, 12.5, "Monitors methane near the new ventilation shaft."), the end of the text:
'...GAS-011OnlineZone B · Gas Levels12.5 ppm✓ Cleared for operationField note: Monitors methane near the new ventilation shaft.Flag for maintenance'

After the <b>Ana</b> add (ANA-001, field note "<b>Ana</b> checked this sensor"), the end of the text:
'...ANA-001OnlineZone B · Gas Levels5 ppm✓ Cleared for operationField note: <b>Ana</b> checked this sensorFlag for maintenance'

The <b> tags show as plain text, and document.querySelectorAll("#item-list b").length is 0, because every value goes in with textContent.

```
```text
(document.querySelector("#tally").textContent   after load, after one mark, after one unmark)
After load:                       '4 of 10 sensors flagged for maintenance.'
After flagging one sensor:        '5 of 12 sensors flagged for maintenance.'
After clearing that flag:         '4 of 12 sensors flagged for maintenance.'
(12 because I had added GAS-011 and ANA-001 before testing the mark.)
```

### 5.3 Explain

- **Why do I listen for `submit` on the form and not `click` on the button?** The `submit` event fires both when the button is clicked and when someone presses Enter inside a field. A `click` listener would miss the Enter key, and the form would reload the page without being checked. Listening for `submit` and calling `event.preventDefault()` first catches every way the form can be sent.
- **Why does `Number("")` need a check before `Number.isInteger()`?** `Number("")` and `Number("   ")` both return `0`, not an error. Without checking for an empty box first, a blank reading would quietly become a valid-looking 0. So I check that the trimmed text isn't empty, and only then convert it with `Number()` and check it. My readings can be decimals like 72.5, so I use `Number.isNaN()` and a 0–1000 range check instead of `Number.isInteger()`.
- **Why must the mark state live in the `items` array and not only in a CSS class?** The page is redrawn from the `items` array after every search, add and mark. If the flag only lived in a CSS class on the card, the next redraw would build a fresh card from the unchanged data and the flag would disappear. My button changes `sensor.needsMaintenance` in the array first, then redraws, so the flag and the tally survive any search.


```text
(git log v0.1.0..HEAD --oneline | wc -l   after the merge of feature/add-items: expect about 26)
(base) ➜  aa1-A00305272 git:(feature/add-items) ✗ git log v0.1.0..HEAD --oneline | wc -l 
      30
```

---

## Part 6: Test, Break and Debug

### 6.1 Test results

> Run every test from your plan (1.4). Mark Pass or Fail. A failure that you found and fixed is a good sign.

| ID | Pass or fail | If fail: what was wrong, and the commit that fixed it |
|---|---|---|
| S1 | Pass | |
| S2 | Pass | |
| S3 | Fail, then Pass | A wrong path showed the generic message with no status code, because `throw` jumped to `catch`. Fixed in "Add the search submit listener once and show the status code on a failed load" |
| S4 | Pass | |
| S5 | Pass | |
| F1 | Pass | |
| F2 | Pass | |
| F3 | Pass | |
| F4 | Pass | |
| F5 | Fail, then Pass | Pressing Enter before typing reloaded the page, because the submit listener was nested inside the input listener. Fixed in "Add the search submit listener once and show the status code on a failed load" |
| A1 | Pass | |
| A2 | Pass | |
| A3 | Pass | |
| A4 | Pass | |
| A5 | Pass | |

### 6.2 Break it on purpose

| Break | What I predicted | Exact Console message (or what I saw) | Cause | Fix |
|---|---|---|---|---|
| (a) Wrong id in a `querySelector` | A red error saying something is null, and the search box would stop working | `Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')` at app.js:186. The cards loaded but typing in the search did nothing. | I changed `"#item-search"` to `"#item-serch"` on line 12. No element has that id, so `querySelector` returned `null`, and line 186 tried to call `addEventListener` on `null`. | Make the id match the HTML exactly: `"#item-search"` |
| (b) No `await` before `response.json()` | A red error about `items`, or the cards not showing | No red error in the Console. The page showed "Lost contact with the sensor network. Check your connection and try again." | Without `await`, `items` held a Promise, not an array. The `for...of` loop in `setNextId` threw "items is not iterable", but my `catch` block caught it and showed the friendly message, so the real error was hidden. | Put `await` back so `items` is the real array. Lesson: `catch` can hide bugs, so a breakpoint is needed to see them. |
| (c) No `event.preventDefault()` in the submit handler | The page would reload when I clicked Register sensor | The page reloaded and the address bar changed to `sensors.html?sensorId=GAS-011&type=Gas+Levels&location=Zone+B&reading=12.5&description=...`. The new card and any form message disappeared, and the Console was cleared. | The browser did its default form action: sending the fields as a GET request and loading a new page, so my JavaScript changes were lost. | Put `event.preventDefault();` back as the first line of the submit handler. |
| (d) No `return` after a refusal message | Two messages might show, or the form would still add the sensor | With Sensor ID empty and every other field valid, no message stayed on screen, and a card with a blank sensor ID was added to the list. | I removed the `return;` after the empty Sensor ID check (line 225). The function kept running past the failed check, every later check passed, and the good-add code cleared the message and pushed the bad sensor. | Put `return;` back after each refusal so the function stops at the first problem. |


### 6.3 Two requests compared

- **The `data.json` row, status and size, when the file is there:** Status **200 OK**, method GET, type json, size **3.1 kB** transferred (2.9 kB file plus headers), time **6 ms** (with "Disable cache" ticked).
- **The same row when the file is renamed:** Status **404 Not Found**, size **0.2 kB** (only Live Server's short "Cannot GET /dashboard/site/data.json" page), time **4 ms**. The page showed "Lost contact with the sensor network (error 404). Please try again later."
- **What changed in the response, and why my code had to check `response.ok`:** The status changed from 200 to 404, and the body changed from my sensor JSON to a short error page. `fetch()` still resolved, because the server did send a response, so without checking `response.ok` my code would have tried to read the error page as JSON. Checking `response.ok` lets me notice the 404 and show a message with the status code.



### 6.4 Bug log

> At least one real bug that you did not plan, found while testing. Write "none" only if you truly found none, and say how you looked.

| # | What I saw | Where I found it (file and line) | Cause | Fix |
|---|---|---|---|---|
| 1 | `TypeError: Cannot set properties of null (setting 'textContent')` in the Console | `dashboard/site/home.js`, line 105 | `sensors.html` loaded `home.js` as well as `app.js`. That page has no `#latest-status`, so `latestStatus` was `null`. | Removed the `home.js` script tag from `sensors.html`, so each page loads only its own script. Commit: "Load only app.js on the sensors page so home.js does not run there" |


### 6.5 My Milestone 1 success criteria, re-checked

| Success criterion (copy from Milestone 1) | Met? | Evidence (a number, a time, a Console line) |
|---|---|---|
| 1. An operator can see the status of every sensor on one page within 3 seconds of opening it. | Yes | All 10 sensors load as cards with their status tags. `document.querySelectorAll("#item-list article").length` returns `10`. In the Network panel, data.json loaded in 6 ms and the page finished in under 1 second. |
| 2. A supervisor can find a specific sensor by its ID or type in under 10 seconds. | Yes | Typing "gas" filtered the list to 2 sensors instantly, and the count line read "Showing 2 of 10 sensors." I timed finding GAS-008 from a fresh page load at about 4 seconds. |
| 3. A technician can register a new sensor or flag one for maintenance in under one minute, and the change is kept. | Partly | Registering GAS-011 took me 38 seconds, and flagging a sensor takes one click (the tally went from "4 of 10" to "5 of 10 sensors flagged for maintenance."). **Not yet kept:** after a reload the new sensor and the flag are gone, because nothing is saved without a server. That's planned for the server milestone. |

### 6.6 Screen sizes

- **375px (no sideways page scroll, text and buttons readable):** Both pages pass. The sensor cards stack in one column, and the long VIB-009 field note wraps inside its card. The sidebar links move above the content, and the search box, form fields and buttons fill the width and are easy to tap. There's no sideways scroll.
- **800px:** The sidebar sits on the left. The sensor list shows 2 columns of cards, and the home page summary cards sit in a row. The form stays readable.
- **1280px:** The sensor list shows 3–4 columns of cards. The form stays at its 480px maximum width, so the lines aren't too long, and the home page's "Recent alerts" shows the first three sensors.
---

## Part 7: Polish

### 7.1 Checks

- [x] `#list-status`, `#latest-status`, `#result-count`, `#no-results` and `#tally` have `aria-live="polite"`, and `#form-message` has `role="alert"`
- [x] Both pages have a `<noscript>` message, and I saw it with JavaScript turned off
- [x] `.hidden`, `.message` and `.done` work, and use colours from `:root`
- [x] No red messages in the Console during normal use
- [x] No `localStorage`, no cookies, and no data from any address except my own `data.json`
- [x] No sideways page scroll at 375px

### 7.2 Contrast re-check

| Text colour | On | What it is | Ratio | Passes? |
|---|---|---|---|---|
| #b42318 | #f2f5f9 | Error message on the page | 6.01 : 1 | Yes |
| #b42318 | #ffffff | Error message on a card | 6.57 : 1 | Yes |
| #1f2d3d | #fff0d4 | Text of a marked (flagged) card | 12.44 : 1 | Yes |
| #8a5600 | #fff0d4 | "Maintenance required" text and Warning tag on a flagged card | 5.47 : 1 | Yes |
| #11704d | #d9f5e6 | Online tag (was #16845b at 4.05 : 1, fixed in Part 7) | 5.26 : 1 | Yes |
| #5a6878 | #f2f5f9 | Subtitle text (was #6b7b8c at 3.97 : 1, fixed in Part 7) | 5.21 : 1 | Yes |
| #5f6f82 | #eef3f9 | Map box text (was #7a8ba0 at 3.12 : 1, fixed in Part 7) | 4.61 : 1 | Yes |
| #ffffff | #1769aa | Button text | 5.77 : 1 | Yes |


### 7.3 Code scan

```text
(the grep commands from step 7.3 of the guide: each one should print nothing)
 $ grep -n "innerHTML" dashboard/site/*.js
$ grep -nE "[^=!]==[^=]" dashboard/site/*.js
$ grep -n "var " dashboard/site/*.js
$ grep -n "alert(" dashboard/site/*.js
$ grep -n "console.log" dashboard/site/*.js
$ grep -n "onclick" dashboard/site/*.html
$ grep -n "localStorage\|document.cookie" dashboard/site/*.js
$ grep -n "important\|style=" dashboard/site/*.css dashboard/site/*.html
(every command printed nothing)
```

### 7.4 Validators and screenshots

- **Home page (HTML):** screenshot `screenshots/m2/home-validation.png`
- **Core page (HTML):** screenshot `screenshots/m2/core-validation.png`
- **What the W3C CSS Validator said (and whether any warning matters):** No errors. The only warnings were about `var()` custom properties, which the validator can't check. They don't matter, because every modern browser supports custom properties and I checked every colour pair in Chrome with a contrast checker.

> Embed your screenshots: `screenshots/m2/home-1280.png`, `screenshots/m2/core-375.png`, `screenshots/m2/core-1280.png`, and `screenshots/m2/core-error-375.png` (a form error on show).

**Home page at 1280px**
![Home page at 1280px](screenshots/m2/home-1280.png)

**Sensors page at 375px**
![Sensors page at 375px](screenshots/m2/core-375.png)

**Sensors page at 1280px**
![Sensors page at 1280px](screenshots/m2/core-1280.png)

**Form error at 375px**
![Sensors page at 375px showing a form error message](screenshots/m2/core-error-375.png)
---

## Part 8: Git and GitHub

**Repository:** https://github.com/Matt120056/Smart-Mine-Operations-Dashboard..git
**Issue #3 (closed):** https://github.com/Matt120056/Smart-Mine-Operations-Dashboard./issues/3
**Issue #4 (closed):** https://github.com/Matt120056/Smart-Mine-Operations-Dashboard./issues/4
**Issue #5 (closed):** https://github.com/Matt120056/Smart-Mine-Operations-Dashboard./issues/5
**Merged Pull Request, Show:** https://github.com/Matt120056/Smart-Mine-Operations-Dashboard./pull/8
**Merged Pull Request, Find:** https://github.com/Matt120056/Smart-Mine-Operations-Dashboard./pull/9
**Merged Pull Request, Add:** https://github.com/Matt120056/Smart-Mine-Operations-Dashboard./pull/10
**Merged Pull Request, Polish:** https://github.com/Matt120056/Smart-Mine-Operations-Dashboard./pull/11
**Three open issues for the server milestone:** https://github.com/Matt120056/Smart-Mine-Operations-Dashboard./issues/12 | https://github.com/Matt120056/Smart-Mine-Operations-Dashboard./issues/13 | https://github.com/Matt120056/Smart-Mine-Operations-Dashboard./issues/14
**Release v0.2.0:** https://github.com/Matt120056/Smart-Mine-Operations-Dashboard./releases/tag/v0.2.0

```text
(git log v0.1.0..HEAD --oneline | wc -l)
(base) ➜  aa1-A00305272 git:(feature/polish) ✗ git log v0.1.0..HEAD --oneline | wc -l
      43
```
```text
(git log v0.1.0..HEAD --format='%ad' --date=short | sort -u | wc -l)
(base) ➜  aa1-A00305272 git:(feature/polish) ✗ git log v0.1.0..HEAD --format='%ad' --date=short | sort -u | wc -l
       3
```
```text
(git tag)

V1.0.0
v0.1.0
```
```text
(git branch -a)
* feature/polish
  main
  master
  remotes/origin/HEAD -> origin/main
  remotes/origin/feature/add-items
  remotes/origin/feature/css-page
  remotes/origin/feature/find-items
  remotes/origin/feature/html-page
  remotes/origin/feature/polish
  remotes/origin/feature/show-items
  remotes/origin/main
  remotes/origin/master
```
```text
(git log --oneline --graph --all | head -25)
* 5758d2a Add the missing sensor registration form and tally line to the sensors page
* 81d5f19 Darken muted, label, green and orange text tokens to pass 4.5:1 contrast
* b48eb62 Record test results, break-it table and success check
* a8e0992 Record test results, break-it table and success check
*   fdb99c1 Merge pull request #10 from Matt120056/feature/add-items
|\  
| *   e7bd531 Merge branch 'main' into feature/add-items
| |\  
| |/  
|/|   
* |   b351691 Merge pull request #9 from Matt120056/feature/find-items
|\ \  
| * | 86f7f97 Record Find feature proof in the notebook
| * | 0901495 Add the search submit listener once and show the status code on a failed load
| * | 2d47aea Show a true count line after every search
| * | a2f1285 Filter sensors by ID and type as the visitor types
| * | 06cfa5b Add search form, count line and no-match message to the core page
| * | 3dce5ea Record commit count after merging the Show feature
|/ /  
| * 96c69a0 Record Add feature proof in the notebook
| * bb47a60 Add maintenance flag button and live tally line
| * 93eeae9 Add a valid sensor to the list and reset the form
| * 8e0ec16 Refuse bad sensor input with exact messages and focus on the bad field
|/  
*   592c149 Merge pull request #8 from Matt120056/feature/show-items
```

---

## Part 9: Reflection

> Two to four sentences each, about your own project.

1. **Async:** Before the data arrived, my sensors page showed "Scanning sensor network..." in the status line, with an empty list underneath, and on Slow 3G that message stayed up for a few seconds. "Non-blocking" means `await fetch("data.json")` only pauses my `loadItems` function, so I could still scroll, use the sidebar and type in the search box while the file downloaded.

2. **Data and page:** I filtered the `items` array and redrew the list with `renderItems`, because the array is the real data and the cards are only a picture of it. If I had hidden cards instead, a newly added sensor or a maintenance flag could have been lost or shown wrongly at the next search, and my "Showing X of 10 sensors." count could have stopped telling the truth.

3. **Validation:** At first I planned to check the reading with `Number.isInteger()`, as in the guide, and forgot that real sensor readings like 72.5 are decimals, so I changed the rule to "is a number from 0 to 1000". Checking only in the browser isn't enough, because someone could skip my page completely, for example by sending a request straight to the server or editing my JavaScript in DevTools, so the server will have to check the same rules again.

4. **The hardest bug:** On the home page I got `TypeError: Cannot set properties of null (setting 'textContent')` at home.js line 105, and clicking the `home.js:105` link in the Console showed that `latestStatus` was `null`. Checking the HTML in the Elements panel showed that sensors.html was loading home.js as well as app.js, so home.js was running on a page without `#latest-status`, and removing that script tag fixed it.

5. **Plan against result:** My Add spec changed in two places: the reading rule became "is a number" instead of "is a whole number", because my data uses decimals, and my mark class became `.flagged` instead of `.done`, because a strike-through would make a sensor needing maintenance look finished. I also rewrote my loading, error and empty messages in mining language ("Scanning sensor network...", "Lost contact with the sensor network..."), so the spec had to be updated to match the code letter for letter.

6. **Next milestone:** The `fetch("data.json")` line will change to a server address, and adding a sensor or flagging maintenance will need to send `POST` or `PUT` requests, so the changes are saved and survive a reload. `buildCard`, `renderItems`, `filterItems`, my `response.ok` check and my form checks can stay as they are, because records from the server will have the same shape as the ones in data.json.

7. **Tools:** If you used any AI tool, say how, and what you did yourself.
 I used Claude (an AI assistant), it helped me fix my Git history after I had a mess up when commiting and had to figure out how to fix it. and I used it for help when it came to keeping track of what I was doing.


### Self-assessment

| Area | Points | My score | One line of justification |
|---|---|---|---|
| Behaviour plan and data file | 10 | 8 | data.json has 10 believable sensors with a tricky and a long item, but my Part 2 commits went to main without a branch, and I adjusted my Add spec late. |
| Show: fetch and render | 20 | 18 | Both pages load from data.json with loading, error (with status code) and empty states, and all text goes in with textContent; the status-code bug needed a fix commit. |
| Find: live filter | 15 | 14 | Filters by ID and type, ignores capitals and spaces, the count is always true, and Enter doesn't reload; the nested listener bug was found and fixed. |
| Add: validated form, mark and tally | 20 | 15 | Validation, the good add, the mark and the tally all work, but the form was missing from the page until Part 7, and I relied heavily on AI for this code. |
| Testing and debugging | 10 | 8 | Full test plan, four break-it tests, a breakpoint, and real bugs with file and line; some tests had to be re-run after the late form fix. |
| Quality and accessibility | 5 | 5 | aria-live and role="alert" on every message, noscript on both pages, every colour pair at 4.5:1 or better after fixes, clean code scan, and validated HTML. |
| Git and GitHub | 15 | 12 | Four merged PRs closing #3–#5, three open issues and a v0.2.0 release, but early commits went to main and my history needed repairing.  |
| Reflection and completeness | 5 | 4 | Every notebook section is filled in and honest about problems and tool use. |

## Bonus (optional)

- **Level up (+3):** which one, the code, and a Console proof: YOUR ANSWER HERE
- **Live site (+2):** https://...