# Studio Project 1, Final Submission and Showcase: Project Notebook

> **How to use this notebook.** Replace every line that says `YOUR ANSWER HERE` (and delete the grey instruction lines that start with `>`) with your own work. Keep the headings. Commit after each part. Do not leave any instruction text in your final version. Save this file in the root of your repository as `notebook-final.md`.

**Student name:** Matt Pheaton
**GitHub username:** Matt120056
**Project name:** Smart mine operations dashboard
**Live site:** https://...
**Repository:** https://github.com/Matt120056/Smart-Mine-Operations-Dashboard..git

> This notebook is my own individual work. I wrote my own plan, code, tests and reflections. I can explain every line of my code.

---

## Part 0: Set Up and Plan the Work

### 0.1 My repository

```text
(git status   and   git tag   and   git log v0.2.0..HEAD --oneline | wc -l   before you start: expect a clean tree, v0.1.0 and v0.2.0, and 0)
Already up to date.
v0.2.0

(base) ➜  aa1-A00305272 git:(main) git log v0.2.0..HEAD --oneline | wc -l
       7
```

### 0.2 My tools

```text
(node -v   and   npm -v   and   curl --version | head -1)
(base) ➜  aa1-A00305272 git:(main) node -v
v22.17.0

(base) ➜  aa1-A00305272 git:(main) npm -v
11.14.1

curl 8.7.1 (arm64-apple-darwin20.0.0) libcurl/8.7.1 OpenSSL/3.6.1 zlib/1.2.13 libssh2/1.11.0 nghttp2/1.57.0
```

- **Render account created and connected to GitHub:** Yes indeed
- **How I will send test requests (curl, curl.exe or Postman):** curl

### 0.3 My database platform

- **Platform I chose for development (local PostgreSQL, or the name of a hosted service):** Local PostgreSQL
- **How I will run SQL (psql, a GUI such as pgAdmin, or the provider's SQL editor):** I will take option 3 for $500
- **Why I chose it (one sentence):** Free and pretty easy to setup

### 0.4 My five issues

> Edit your three open Milestone 2 issues so they become the best-fitting of these five, and create the rest. Every issue gets a specific title.

| Issue | Title (as written on GitHub) | Branch | Pull Request closes it? |
|---|---|---|---|
| Server (Parts 2 and 3) | Create server API endpoints for retrieving and managing sensors
 | `feature/server-api` | Yes |
| Database (Part 4) | Save registered sensors in the database permanently
 | `feature/database` | Yes |
| Connect (Part 5) | Make the maintenance flag remember its state
 | `feature/connect-client` | Yes |
| Deploy (Parts 4.9 and 7) | Deploy the Smart Mine Dashboard with a production database on Render
 | `feature/deploy` | Closed by me, with the live URL in a comment |
| Docs (Part 8) | Complete project documentation and prepare the v1.0.0 release
 | `feature/docs-showcase` | Yes |

**Issue numbers:** Server # 2 , Database # 1 , Connect # 3 , Deploy # 4 , Docs # 5

### 0.5 Starter files

```text
(git status --short   after you copy the starter files into the repository)
(base) ➜  aa1-A00305272 git:(main) git status --short
 M Final_ProjectMD.md
 M dashboard/site/sensors.html

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        README-template.md
```

---

## Part 1: Plan Before You Code

### 1.1 API spec

> One row per request. Use your own plural noun in the paths (for example `/offers`). Write the exact messages now, and use them exactly in the code. The messages for the Add rules are the same ones you wrote in Milestone 2, in the same order.

**My resource name (plural, lower case):** sensors 

| Method and path | What it does | What the browser sends | Success: status and body | Errors: status and exact body |
|---|---|---|---|---|
| GET /sensors | Return every item | nothing | 200 — JSON array containing all sensors. [] if there are none. | 500 — {"message":"Could not load sensors. Please try again."} |
| POST /sensors | Create one item | JSON: sensorId, type, location, reading, description | 201 — JSON object containing the newly created sensor, including its generated id, default status, and needsMaintenance. | 400 — {"message":"Enter a sensor ID, for example GAS-011."} or the applicable validation message below. 500 — {"message":"Could not save the sensor. Please try again."} |
| DELETE /sensors/:id | Remove one item | nothing (the id is in the path) | 204 — Empty response body. | 500 — {"message":"Could not remove sensor. Please try again."} |

- **What my server does when DELETE gets an id that does not exist (204 as in Outcome 8, or 404), and why:** The server will return 204 No Content, even if the sensor does not exist. This makes DELETE idempotent, meaning repeating the same delete request has the same successful result. It also follows Outcome 8.
- **Which fields the form sends, and which fields the database fills in by itself (defaults):** The form sends:
- sensorId
- type
- location
- reading
- description
The database fills in:
- id — automatically generated.
- status — defaults to Online.
- needsMaintenance — defaults to false.
- **The Remove button text, and the exact message if a remove fails:** Button text: Remove

Failure message: Could not remove sensor. Please try again.
- **The exact message when the browser cannot reach the server at all (add, remove and load):** Cannot connect to the server. Please check your connection and try again.

### 1.2 Data model

> Step 1: entities. Step 2: attributes, which become columns. Step 3: relationships, which become foreign keys. Use lower-case column names with no spaces, the same as your Milestone 2 field names. If a field name had capital letters (for example `ownerName`), rename it everywhere first.

**Entity I need to remember (one table):** YOUR ANSWER HERE

| JSON field (Milestone 2) | Column name | SQL type | Constraint or default | Why |
|---|---|---|---|---|
| id | id | SERIAL | PRIMARY KEY | Automatically creates a unique record ID. |
| sensorid | sensor_id | TEXT | NOT NULL, UNIQUE | Stores the sensor identifier, for example GAS-01. |
| type | type | TEXT | NOT NULL | Stores type of sensor |
| location | location | TEXT | NOT NULL | Stores the mine zone where the sensor is installed. |
| status | status | TEXT | NOT NULL, DEFAULT 'Online' | Stores whether the sensor is Online, Warning or Offline. |
| reading | reading | DOUBLE PRECISION | NOT NULL | Stores the sensor's current decimal measurement. |
| needsMaintenance | needs_maintenance | BOOLEAN | NOT NULL, DEFAULT | Tracks whether the sensor needs maintenance. |
| description | description | TEXT | NOT NULL | Stores the sensor's field note. |

**Second entity (on paper, in my own project):** sensor_readings — stores historical measurements recorded by each sensor, including the reading value and the date and time it was recorded.

**The relationship between the two (one-to-many: which side is "one", which side is "many"):** One sensors record can have many sensor_readings records. Each sensor reading belongs to one sensor. The sensor_id column in sensor_readings is a foreign key that references the id column in sensors.

```sql
CREATE TABLE sensors (
    id SERIAL PRIMARY KEY,
    sensor_id TEXT NOT NULL UNIQUE,
    type TEXT NOT NULL,
    location TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Online',
    reading DOUBLE PRECISION NOT NULL
        CHECK (reading >= 0 AND reading <= 1000),
    needs_maintenance BOOLEAN NOT NULL DEFAULT false,
    description TEXT NOT NULL
);
```

> The SQL above is the second table's `CREATE TABLE` including the foreign key line. Writing it is required. Building it is a bonus.

CREATE TABLE sensor_readings (
    id SERIAL PRIMARY KEY,
    sensor_id INTEGER NOT NULL
        REFERENCES sensors(id) ON DELETE CASCADE,
    reading DOUBLE PRECISION NOT NULL
        CHECK (reading >= 0 AND reading <= 1000),
    recorded_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

### 1.3 Test plan

> Write these BEFORE the code. Keep the same ids when you run them in Part 6. At least 12 API tests, plus the persistence and live tests. Your 15 tests from Milestone 2 (S, F and A) stay in the plan and are re-run in Part 6.

| ID | Layer | Do this | You should see |
|---|---|---|---|
| G1 | API | GET /sensors | 200 and a JSON array of sensors |
| G2 | API |GET /sensors after adding a sensor | 200 and the new sensor in the list |
| P1 | API | POST a valid sensor | 201 and the new sensor returned |
| P2 | API | POST without sensorId | 400 and sensor ID required message |
| P3 | API | POST with a sensor ID longer than 10 characters | 400 and maximum length message |
| P4 | API | POST without type | 400 and sensor type required message |
| P5 | API | POST without location | 400 and location required message |
| P6 | API | POST with a reading above 1000 | 400 and reading range message |
| D1 | API | DELETE an existing sensor ID | 204 and the sensor is removed |
| D2 | API | DELETE an ID that does not exist | 204 and no database change |
| D3 | API | DELETE using an invalid ID | 204 and no database change |
| X1 | API | A path that does not exist | 404 Not Found |
| R1 | Database | Add an item, restart the server, ask for the list | The sensor stays in PostgreSQL |
| R2 | Page | Add an item in the page, reload the page | The sensor stays visible |
| L1 | Live | Run G1, P1 and D1 against the live address | The live API returns the expected results |
| RM1 | Page | Press Remove on a card | The card disappears after successful deletion |
| RM2 | Page | Press Remove on a card while a search is active | The card disappears and the search results update |

### 1.4 "Done when" checklists

> Three checks for each issue, copied from your test plan. Paste what you wrote on GitHub.

| Issue | "Done when" (three checks, with test ids) |
|---|---|
| Server | G1: GET sensors works; P1: valid sensor can be added; D1: sensor can be deleted. |
| Database | R1: data survives server restart; R2: data survives page reload; P6: invalid reading is rejected. |
| Connect | Page loads sensors from the server; adding a sensor saves through POST; removing a sensor uses DELETE. |
| Deploy | Production database is created; production schema and seed data are loaded; live API responds successfully. |
| Docs | README explains the project; setup instructions work; known limitations and future work are documented. |

---

## Part 2: A Node Project (Outcome 7)

### 2.1 Node is not the browser

```text
(in the Node REPL, started with the command  node :   document   and   typeof document   and   typeof window   and   typeof process   and   process.argv.length)

Welcome to Node.js v22.17.0.
Type ".help" for more information.
> typeof document
'undefined'
> typeof window
'undefined'
> typeof process
'object'
> process.argv.length
1
```
```text
(the output of  node hello.js  where hello.js holds one console.log line)

(base) ➜  aa1-A00305272 git:(feature/database) ✗ node hello.js 
Hello from Node.js!




```
```text
(the command that reads your Milestone 2 data file with fs, and the number it printed)

(base) ➜  aa1-A00305272 git:(feature/database) ✗ node -e "const fs = require('fs'); const sensors = JSON.parse(fs.readFileSync('public/data.json', 'utf8')); console.log('Number of sensors:', sensors.length);"
Number of sensors: 10
```

- **Where did the console.log text appear, and why is that different from Outcome 5:** YOUR ANSWER HERE
- **Why can a Node script read my files, but a script in a web page cannot:** YOUR ANSWER HERE

### 2.2 `.gitignore` first

```text
(cat .gitignore)
(base) ➜  aa1-A00305272 git:(feature/database) ✗ cat .gitignore 
# Dependencies
node_modules/

# Environment variables
.env
.env.*

!.env.example

# macOS files
.DS_Store

# Logs
*.log
npm-debug.log*%         

```
```text
(git status --short   after npm install: node_modules must not appear)
(base) ➜  aa1-A00305272 git:(feature/database) ✗ git status --short
 M Final_ProjectMD.md
 M index.js
 M validateItem.js
?? hello.js

```

- **Why does `node_modules/` not belong in Git, and how does a teammate get the packages back:** 
- **Why does `.env` go in the same file:** so that the program can see the URL and port, if its outside the project file it will not connect.

### 2.3 package.json and npm

```text
(cat package.json)
{
  "name": "dashboard",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1",
    "start": "node index.js",
    "dev": "nodemon index.js"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "commonjs",
  "dependencies": {
    "dotenv": "^18.0.10",
    "express": "^5.3.0",
    "pg": "^8.23.1"
  },
  "devDependencies": {
    "nodemon": "^3.1.14"
  }
}

```
```text
(ls node_modules | wc -l   and   ls package-lock.json)

107 | 1
```

- **What `package-lock.json` is for:** Its like the ID card for the project, it says what the prject and and what packages it needs. 
- **What `npm start` runs, and why it is better than everyone typing the file name:** it starts the index.js file and its easy to just say npm start when you dont know what the file is your trying to start if your not the main dev on a project.

### 2.4 My first module

```js

function validateItem(body) {
  if (!body) {
    return "Enter a sensor ID, for example GAS-011.";
  }

  const sensorId = body.sensorId;
  const type = body.type;
  const location = body.location;
  const readingText = String(body.reading ?? "").trim();
  const description = body.description;

  if (typeof sensorId !== "string" || sensorId.trim() === "") {
    return "Enter a sensor ID, for example GAS-011.";
  }

  if (sensorId.trim().length > 10) {
    return "Keep the sensor ID to 10 characters or fewer.";
  }

  if (typeof type !== "string" || type === "") {
    return "Choose what the sensor measures from the Sensor type list.";
  }

  if (typeof location !== "string" || location === "") {
    return "Choose the zone where the sensor is installed.";
  }

  if (readingText === "") {
    return "Enter the current reading, for example 72.5.";
  }

  const reading = Number(readingText);

  if (Number.isNaN(reading)) {
    return "The reading must be a number, for example 72.5.";
  }

  if (reading < 0 || reading > 1000) {
    return "The reading must be between 0 and 1000.";
  }

  if (typeof description !== "string" || description.trim() === "") {
    return "Add a short field note describing where the sensor is and what it watches.";
  }

  return "";
}

module.exports = validateItem;

```

```text
(four calls of validateItem from the terminal, one for each rule and one good one: the exact output of each)
```
```text
(what Node says when you write  require("validateItem")  without ./ )
```

- **What the `./` tells Node:** YOUR ANSWER HERE
- **Why my validator returns a message and not true or false:** YOUR ANSWER HERE

```text
(git log v0.2.0..HEAD --oneline | wc -l   after Part 2)
22
```

---

## Part 3: A Server That Answers (Outcome 8)

### 3.1 Hello Express

- **The address I opened, and what the browser showed:** http://localhost:3000/hello — the browser displayed the response from the Express /hello route
- **What the terminal printed when I opened it:** The terminal printed a request log showing GET /hello.
- **What `req` and `res` are, in one line each:** req is the request object, which contains information sent by the client.
res is the response object, which the server uses to send information back to the client.

### 3.2 Middleware

```js
app.use(function (req, res, next) {
  console.log(req.method + " " + req.path);
  next();
});

app.use(express.static("public"));
app.use(express.json());
```

- **What the logging middleware prints for a missing page, and why it still prints:** It prints the HTTP method and requested path, such as GET /missing-page. It still prints because the logging middleware runs before Express checks whether a route or static file exists. 
- **Why `express.static("public")` and `express.json()` are registered before the routes:** They need to run before the routes so Express can serve files from the public folder and read JSON data sent in request bodies. This makes that information available when the route handlers run.

### 3.3 Data in memory

```text
(the Node line that shows the id problem of  tasks.length + 1  after a delete, and its output)
const tasks = [{id: 1}, {id: 2}, {id: 3}];
tasks.splice(1, 1);
const nextId = tasks.length + 1;
console.log("Remaining IDs:", tasks.map(task => task.id));
console.log("New ID using length + 1:", nextId);
'
Remaining IDs: [ 1, 3 ]
New ID using length + 1: 3
```

- **Why I use a `nextId` counter and not `length + 1`:** The array length changes when an item is deleted. If I use length + 1, the application could reuse an ID that already belongs to another item. A separate nextId counter keeps IDs unique as new items are added.



### 3.4 to 3.6 My three routes

```js
// GET: Return all sensors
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

// POST: Add a new sensor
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

// DELETE: Remove a sensor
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
```

- **What happened when I took `Number()` away in the delete route, and what the client saw:** When I removed Number(), the ID from req.params stayed as a string instead of becoming a number. This caused the numeric ID validation to fail. The client did not successfully delete the sensor and received an unsuccessful response.

### 3.7 Tests with curl (or Postman)

> Paste each command and the answer. Use `-i` so the status line shows.

```text
(G1: the list)
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 747
ETag: W/"2eb-Mf1S5PvWMGtgj4ne8gG5aCInCG4"
Date: Tue, 15 Dec 2026 05:19:23 GMT
Connection: keep-alive
Keep-Alive: timeout=5

[{"id":1,"sensorId":"GAS-001","type":"Gas","location":"North Tunnel","status":"Online","reading":42.5,"needsMaintenance":false,"description":"Gas monitoring sensor in the North Tunnel."},{"id":2,"sensorId":"TEMP-002","type":"Temperature","location":"Main Shaft","status":"Online","reading":28.4,"needsMaintenance":false,"description":"Temperature monitoring sensor in the Main Shaft."},{"id":3,"sensorId":"AIR-003","type":"Air Quality","location":"Processing Area","status":"Online","reading":65,"needsMaintenance":true,"description":"Air quality monitoring sensor in the Processing Area."},{"id":8,"sensorId":"AIR-812","type":"Air Quality","location":"Zone C","status":"Online","reading":820,"needsMaintenance":false,"description":"Its the sun"}]%
```
```text
(P1: a good POST)
-H "Content-Type: application/json" \
-d '{"sensorId":"GAS-011","type":"Gas","location":"North Tunnel","reading":72.5,"description":"Testing a new gas sensor."}'
HTTP/1.1 201 Created
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 168
ETag: W/"a8-Nxjs7XDjZSKcapduR3hiCbpLKJA"
Date: Tue, 15 Dec 2026 05:19:43 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"id":9,"sensorId":"GAS-011","type":"Gas","location":"North Tunnel","status":"Online","reading":72.5,"needsMaintenance":false,"description":"Testing a new gas sensor."}%   
```
```text
(P2 to P6: every refused POST, one after the other)
HTTP/1.1 400 Bad Request
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 53
ETag: W/"35-2p+dRG2SGpbkIU37KqReYwZTyF0"
Date: Tue, 15 Dec 2026 05:20:13 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"message":"Enter a sensor ID, for example GAS-011."}HTTP/1.1 400 Bad Request
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 59
ETag: W/"3b-y4mdusoSuwppaIhlYR2h8QvGOUE"
Date: Tue, 15 Dec 2026 05:20:14 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"message":"Keep the sensor ID to 10 characters or fewer."}HTTP/1.1 400 Bad Request
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 72
ETag: W/"48-BlhIONGcdNnjghcpEdiXSkiYW3I"
Date: Tue, 15 Dec 2026 05:20:14 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"message":"Choose what the sensor measures from the Sensor type list."}HTTP/1.1 400 Bad Request
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 60
ETag: W/"3c-PDBE6mV2PSOeTg4AKpKrQRy1D7Y"
Date: Tue, 15 Dec 2026 05:20:14 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"message":"Choose the zone where the sensor is installed."}HTTP/1.1 400 Bad Request
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 53
ETag: W/"35-0QV6qvMoDSH6zfUI4IWY4QCk8WE"
Date: Tue, 15 Dec 2026 05:20:14 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"message":"The reading must be between 0 and 1000."}% 
```
```text
(D1: a DELETE, then the list again)
HTTP/1.1 204 No Content
X-Powered-By: Express
Date: Tue, 15 Dec 2026 05:21:39 GMT
Connection: keep-alive
Keep-Alive: timeout=5

HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 916
ETag: W/"394-fj101wLY31YPJ6VBW5MGmpJQ8fY"
Date: Tue, 15 Dec 2026 05:21:39 GMT
Connection: keep-alive
Keep-Alive: timeout=5

[{"id":1,"sensorId":"GAS-001","type":"Gas","location":"North Tunnel","status":"Online","reading":42.5,"needsMaintenance":false,"description":"Gas monitoring sensor in the North Tunnel."},{"id":2,"sensorId":"TEMP-002","type":"Temperature","location":"Main Shaft","status":"Online","reading":28.4,"needsMaintenance":false,"description":"Temperature monitoring sensor in the Main Shaft."},{"id":3,"sensorId":"AIR-003","type":"Air Quality","location":"Processing Area","status":"Online","reading":65,"needsMaintenance":true,"description":"Air quality monitoring sensor in the Processing Area."},{"id":8,"sensorId":"AIR-812","type":"Air Quality","location":"Zone C","status":"Online","reading":820,"needsMaintenance":false,"description":"Its the sun"},{"id":9,"sensorId":"GAS-011","type":"Gas","location":"North Tunnel","status":"Online","reading":72.5,"needsMaintenance":false,"description":"Testing a new gas sensor."}]%  
```
```text
(D2 and D3, and X1: the wrong path)
HTTP/1.1 204 No Content
X-Powered-By: Express
Date: Tue, 15 Dec 2026 05:22:09 GMT
Connection: keep-alive
Keep-Alive: timeout=5

HTTP/1.1 204 No Content
X-Powered-By: Express
Date: Tue, 15 Dec 2026 05:22:09 GMT
Connection: keep-alive
Keep-Alive: timeout=5

HTTP/1.1 404 Not Found
X-Powered-By: Express
Content-Security-Policy: default-src 'none'
X-Content-Type-Options: nosniff
Content-Type: text/html; charset=utf-8
Content-Length: 149
Date: Tue, 15 Dec 2026 05:22:09 GMT
Connection: keep-alive
Keep-Alive: timeout=5

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Error</title>
</head>
<body>
<pre>Cannot GET /wrong-path</pre>
</body>
</html>
```

### 3.8 Query strings

```text
(a request with ?x=1&y=two, and what the terminal printed from req.query)
{ x: '1', y: 'two' }
```

- **Where in the request does each of these live: `req.params`, `req.query`, `req.body`:** req.params contains values from the URL path, such as a sensor ID. req.query contains values after the question mark in the URL. req.body contains the data sent with the request, usually as JSON.

### 3.9 Express serves my Milestone 2 site

- **The address of my page now (no Live Server):** http://localhost:3000.
- **What the Network panel showed for the data request, and what is the same and different from Milestone 2:** 
The Network panel showed a GET request to /sensors that returned a 200 OK status. The response contained the sensor data in JSON format. This is similar to Milestone 2 because the website still displays the same sensor information. The difference is that the data is now retrieved from my Express server and PostgreSQL database instead of being loaded directly from the local data.json file.

### 3.10 Restart test

- **What I added, what happened after the server restarted, and why:** I added a sensor through the application and confirmed that it remained after refreshing the page. The data is stored in PostgreSQL, so it is not lost when the page reloads. I also tested adding and deleting a sensor through the API.

```text
(git log v0.2.0..HEAD --oneline | wc -l   after the merge of feature/server-api: expect about 12)
(base) ➜  aa1-A00305272 git:(feature/database) ✗ git log v0.2.0..HEAD --oneline | wc -l
      22
```

---

## Part 4: A Database That Remembers (Outcome 9)

### 4.1 My development database

- **Connection string, with the password and host hidden (keep the shape):** `postgresql://mattpheaton:***@HOST:5432/smart_mine_dev`
- **Proof that .env is ignored:** (base) ➜  aa1-A00305272 git:(feature/database) ✗ git check-ignore -v .env
.gitignore:5:.env       .env

```text
(git check-ignore -v .env) 
(base) ➜  aa1-A00305272 git:(feature/database) ✗ git check-ignore -v .env
.gitignore:5:.env       .env
```

### 4.2 schema.sql

```sql
CREATE TABLE sensors (
    id SERIAL PRIMARY KEY,
    sensor_id TEXT NOT NULL UNIQUE,
    type TEXT NOT NULL,
    location TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Online',
    reading DOUBLE PRECISION NOT NULL
        CHECK (reading >= 0 AND reading <= 1000),
    needs_maintenance BOOLEAN NOT NULL DEFAULT false,
    description TEXT NOT NULL
);
```

```text
(the output that shows the table's columns: \d tablename in psql, or the same information from your tool)
smart_mine_dev=# \d sensors
                                      Table "public.sensors"
      Column       |       Type       | Collation | Nullable |               Default               
-------------------+------------------+-----------+----------+-------------------------------------
 id                | integer          |           | not null | nextval('sensors_id_seq'::regclass)
 sensor_id         | text             |           | not null | 
 type              | text             |           | not null | 
 location          | text             |           | not null | 
 status            | text             |           | not null | 'Online'::text
 reading           | double precision |           | not null | 
 needs_maintenance | boolean          |           | not null | false
 description       | text             |           | not null | 
Indexes:
    "sensors_pkey" PRIMARY KEY, btree (id)
    "sensors_sensor_id_key" UNIQUE CONSTRAINT, btree (sensor_id)
Check constraints:
    "sensors_reading_check" CHECK (reading >= 0::double precision AND reading <= 1000::double precision)
```

### 4.3 seed.sql

```sql

INSERT INTO sensors (
    sensor_id,
    type,
    location,
    status,
    reading,
    needs_maintenance,
    description
)
VALUES
(
    'GAS-001',
    'Gas',
    'North Tunnel',
    'Online',
    42.5,
    false,
    'Gas monitoring sensor in the North Tunnel.'
),
(
    'TEMP-002',
    'Temperature',
    'Main Shaft',
    'Online',
    28.4,
    false,
    'Temperature monitoring sensor in the Main Shaft.'
),
(
    'AIR-003',
    'Air Quality',
    'Processing Area',
    'Online',
    65.0,
    true,
    'Air quality monitoring sensor in the Processing Area.'
);

```

```text
(SELECT count(*) FROM yourtable;   and the row that has the tricky text)
smart_mine_dev=# SELECT count(*) FROM sensors;
 count 
-------
     5
(1 row)


 id | sensor_id |    type     |    location     | status | reading | needs_maintenance |                      description                      
----+-----------+-------------+-----------------+--------+---------+-------------------+-------------------------------------------------------
  1 | GAS-001   | Gas         | North Tunnel    | Online |    42.5 | f                 | Gas monitoring sensor in the North Tunnel.
  2 | TEMP-002  | Temperature | Main Shaft      | Online |    28.4 | f                 | Temperature monitoring sensor in the Main Shaft.
  3 | AIR-003   | Air Quality | Processing Area | Online |      65 | t                 | Air quality monitoring sensor in the Processing Area.
  8 | AIR-812   | Air Quality | Zone C          | Online |     820 | f                 | Its the sun
  9 | GAS-011   | Gas         | North Tunnel    | Online |    72.5 | f                 | Testing a new gas sensor.
(5 rows)


```

### 4.4 Constraints at work

```text
(the error when you INSERT a row with no value for a NOT NULL column)
ERROR:  null value in column "description" of relation "sensors" violates not-null constraint
DETAIL:  Failing row contains (10, TEST-001, Gas, North Tunnel, Online, 72.5, f, null).
```
```text
(what happened when you INSERT a row with an empty title '' , and the SQL that removed it)
When I tried to insert a sensor without a description, PostgreSQL rejected the INSERT because the description column has a NOT NULL constraint. The error showed that the description value was null.

ERROR: null value in column "description" of relation "sensors" violates not-null constraint
```

- **What NOT NULL stops, and what it does not stop:** NOT NULL prevents a database column from being left without a value. It does not prevent someone from entering an empty string, because an empty string is still a value.
- **Why I still need validation on the server:** Server-side validation checks whether the submitted information makes sense before it reaches the database. It checks required fields, sensor ID length, and whether the reading is a valid number between 0 and 1000. Database constraints provide another layer of protection.

### 4.5 Connecting from Node

```text
(the output of the one-line connection test, SELECT NOW())
◇ injected env (2) from .env
◇ injected env (0) from .env
{ now: 2026-12-15T05:36:31.628Z }
```

- **What the dotenv message says when the .env file is missing:** It reports that zero environment variables were loaded, commonly shown as injecting env (0) from .env or a similar message depending on the dotenv version.



### 4.6 My routes with PostgreSQL

```js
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

// DELETE: Remove a sensor from PostgreSQL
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
```

```text
(a POST whose title is  x'); DROP TABLE yourtable;--   and the list afterwards)
HTTP/1.1 201 Created
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 171
ETag: W/"ab-cW02hRSYRDXLwbUBZ3j2hsYjXyg"
Date: Tue, 15 Dec 2026 05:37:48 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"id":12,"sensorId":"SQL-TEST","type":"Gas","location":"North Tunnel","status":"Online","reading":72.5,"needsMaintenance":false,"description":"x'); DROP TABLE sensors;--"}%  

HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 1253
ETag: W/"4e5-mZhJ1yNyDHT3opxN/ef4KG/y0zo"
Date: Tue, 15 Dec 2026 05:38:49 GMT
Connection: keep-alive
Keep-Alive: timeout=5

[{"id":1,"sensorId":"GAS-001","type":"Gas","location":"North Tunnel","status":"Online","reading":42.5,"needsMaintenance":false,"description":"Gas monitoring sensor in the North Tunnel."},{"id":2,"sensorId":"TEMP-002","type":"Temperature","location":"Main Shaft","status":"Online","reading":28.4,"needsMaintenance":false,"description":"Temperature monitoring sensor in the Main Shaft."},{"id":3,"sensorId":"AIR-003","type":"Air Quality","location":"Processing Area","status":"Online","reading":65,"needsMaintenance":true,"description":"Air quality monitoring sensor in the Processing Area."},{"id":8,"sensorId":"AIR-812","type":"Air Quality","location":"Zone C","status":"Online","reading":820,"needsMaintenance":false,"description":"Its the sun"},{"id":9,"sensorId":"GAS-011","type":"Gas","location":"North Tunnel","status":"Online","reading":72.5,"needsMaintenance":false,"description":"Testing a new gas sensor."},{"id":11,"sensorId":"","type":"Gas","location":"North Tunnel","status":"Online","reading":72.5,"needsMaintenance":false,"description":"Testing an empty sensor ID."},{"id":12,"sensorId":"SQL-TEST","type":"Gas","location":"North Tunnel","status":"Online","reading":72.5,"needsMaintenance":false,"description":"x'); DROP TABLE sensors;--"}]%   


```

- **What a parameterized query is, and what SQL injection would have done without it:** A parameterized query separates SQL instructions from the data being submitted. The $1, $2, and other placeholders are filled with values separately. Without parameterization, someone could try to enter SQL commands as data and potentially change or damage the database.
- **Why `RETURNING *`, why `result.rows[0]`, and why `ORDER BY id`:** RETURNING sends the newly inserted database row back after an INSERT. result.rows[0] gets the first returned row so the server can send it to the client. ORDER BY id keeps the sensor list in a consistent order.

### 4.7 Persistence

- **What I added, what I did to the server, and what the list showed afterwards. How is this different from 3.10:**  I added a sensor and confirmed that it was stored in PostgreSQL. Unlike the earlier in-memory version in Part 3.10, the data is stored in a database and is not lost when the Node server restarts.

### 4.8 Port and Pull Request

```text
(PORT=4000 npm start   or the Windows form: the line that proves the port comes from the environment)
(base) ➜  aa1-A00305272 git:(feature/database) ✗ npm start

> dashboard@1.0.0 start
> node index.js

◇ injected env (2) from .env
Server listening on port 3000
Server listening status: true
```

- **The Pull Request link, and the line in it that closes the Database issue:** 
https://github.com/Matt120056/Smart-Mine-Operations-Dashboard./issues/13

```text
(git log v0.2.0..HEAD --oneline | wc -l   after the merge of feature/database: expect about 20)
22
```

### 4.9 My first deploy

- **Where my production database lives (Render PostgreSQL), its region, the date I created it, and the date it expires (30 days later):** Render | Ohio (US East) | Dec 15th (mydatabase corrupted or something it just stopped responding) | Expires jan 14th.
- **Which address the web service uses, and which one I used from my computer to run my SQL files (internal or external), and why:** The Render web service uses the Internal Database URL because it runs inside Render in the same region. I used the External Database URL from my Mac because my computer connects from outside Render.
- **The names of the settings in the Render dashboard (names only, no values), and whether I needed DATABASE_SSL:**
DATABASE_URL. I did not need DATABASE_SSL because I used the Internal Database URL. 

```text
(how I ran schema.sql and seed.sql against the production database, and the output of SELECT count(*))

SELECT COUNT(*) FROM sensors;

 count
-------
     3
(1 row)
```

```text
(curl -i https://MY-LIVE-ADDRESS/items   the status line and the first line of the answer)

HTTP/2 200
[{"id":1,"sensorId":"GAS-001","type":"Gas","location":"North Tunnel","status":"Online","reading":42.5,"needsMaintenance":false,"description":"Gas monitoring sensor in the North Tunnel."}]
```

- **Anything that went wrong on the first deploy, how I found out, and the fix (or "nothing"):** surprisingly it worked first time around.

---

## Part 5: Connect the Page to the Server (Outcome 10)

### 5.1 Load from the server

```js
const response = await fetch("/sensors");
```

- **The request the Network panel now shows (method, path, status, type):** GET /sensors, status 200, type fetch.
- **Why the path is `/items`-style and not a full address with localhost:** The page and API are served by the same Express server, so a relative path works locally and on Render without changing the code.
- **Proof that no script still asks for the old data file:** grep -n "data.json" public/*.js returned no results.

```text
(grep -n "data.json" public/*.js   should print nothing) it does indeed print nothing
```

### 5.2 Add through the server

```js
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
```

- **Why the page checks the form AND the server checks it again:** The browser checks give the user quick feedback and stop incorrect information before it is sent. The server checks protect the database because someone could bypass the browser checks and send a request directly to the API.

- **Where the new item's id comes from now:** The id is generated automatically by PostgreSQL because the id column uses SERIAL PRIMARY KEY. The server returns the saved sensor, including its new id, using RETURNING.

- **What the form shows when the server refuses (I tested it with the browser checks off, or with curl):** The form displays the error message returned by the server. For example, if I use a sensor ID that already exists, the server returns a 400 response with "That sensor ID already exists."

### 5.3 Remove

```js
async function removeSensor(id) {
  try {
    const response = await fetch(API_URL + "/" + id, {
      method: "DELETE"
    });

    if (response.status !== 204) {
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
```

- **Why the page checks the status code 204, and what it does if it is something else:** The page checks for status code 204 because it means the server successfully processed the delete request. If the response is 204, the sensor is removed from the browser's list. If it receives any other status code, it displays an error message and keeps the sensor in the list.

### 5.4 Mark (still only in the browser)

- **What happens to a mark after I reload, and why:** The mark resets after I reload the page because the mark is only changed in the browser. It is not saved to PostgreSQL.

- **Where this limitation appears in my README, and what the fix would be:** It should be listed under Known Limitations or Future Work in my README. The fix would be to add a PATCH /sensors/:id route that updates needs_maintenance in PostgreSQL, then update the browser code to send a PATCH request.

### 5.5 Trace one click through every layer

> Fill in the file and line (or the screenshot name) where each step happens in YOUR project.

| Step | What happens | Built in | Where in my project |
|---|---|---|---|
| 1 | The submit event fires and `preventDefault()` stops the reload | 5.3 | public/app.js — addForm submit event listener and event.preventDefault() |
| 2 | The values are read and checked in the browser | 5.1, 5.2 | public/app.js — form values and client-side validation checks |
| 3 | `fetch` sends a POST request | 6.2, 10.1 | public/app.js — fetch("/sensors", { method: "POST", ... }) |
| 4 | The request travels the network (method, path, headers, body) | 1.1 | Browser Developer Tools — Network tab, POST /sensors, Request Headers and Payload |
| 5 | Middleware runs in order: log, then `express.json()` | 8.2 | index.js — request logging middleware, express.static("public"), and express.json() |
| 6 | The route handler runs and the server checks the data | 8.1, 7.3 | index.js — app.post("/sensors", ...); validateItem.js — server-side validation |
| 7 | `db.query` runs an INSERT against PostgreSQL | 9.2 | index.js — db.query() INSERT statement |
| 8 | The database makes the id and returns the row | 9.1 | database/schema.sql — id SERIAL PRIMARY KEY; index.js — SQL RETURNING |
| 9 | Express answers 201 with the new row as JSON | 8.4 | index.js — res.status(201).json(result.rows[0]) |
| 10 | The `fetch` Promise resolves and the body is parsed | 6.2, 6.3 | public/app.js — await fetch(...) and await response.json() |
| 11 | The card is built and appears, with no reload | 5.2 | public/app.js — items.push(data), filterItems(...), and updateTally() |

```text
(the terminal lines from the server for one add, in order) POST /sensors
```

### 5.6 Pull Request

```text
(git log v0.2.0..HEAD --oneline | wc -l   after the merge of feature/connect-client: expect about 26)

(base) ➜  aa1-A00305272 git:(main) git log v0.2.0..HEAD --oneline | wc -l   
      29
```

---

## Part 6: Test, Break and Debug

### 6.1 Test results

> Run every test from your plan (1.3), and your 15 tests from Milestone 2. Mark Pass or Fail. A failure that you found and fixed is a good sign.

| ID | Pass or fail | If fail: what was wrong, and the commit that fixed it |
|---|---|---|
| G1 | Pass | |
| G2 | Pass | |
| P1 | Pass | |
| P2 | Pass | |
| P3 | Pass | |
| P4 | Pass | |
| P5 | Pass | |
| P6 | Pass | |
| D1 | Pass | |
| D2 | Pass | |
| D3 | Pass | |
| X1 | Pass | |
| R1 | Pass | |
| R2 | Pass | |
| L1 | Pass | |
| RM1 | Pass | |
| RM2 | Pass | |

| Milestone 2 tests | Pass or fail | Notes |
|---|---|---|
| S1 to S5 (Show) | Pass | Sensor cards display correctly, including loading, empty-list and error states. |
| F1 to F5 (Find) | Pass | Search works with capitals, extra spaces, partial matches and no-match results. |
| A1 to A5 (Add) | Pass |Valid sensors can be added; missing or invalid fields show helpful validation messages. |

### 6.2 Status codes

| Request | Status I saw | Where I read it (curl, Network panel or terminal) | What it tells me about where to look |
|---|---|---|---|
| A good GET | 200 OK | curl | The GET route and database query are working. |
| A good POST | 201 Created | curl | The POST route, validation and database insert are working. |
| A refused POST | 400 Bad Request | curl | The request reached the server but failed validation. |
| A good DELETE | 204 No Content | curl | The DELETE route successfully removed the record. |
| A wrong path | 404 Not Found | curl | The requested route does not exist. |
| A request while the database is unreachable | 500 Internal Server Error* | curl/terminal | The server cannot complete the database query; check the database connection and server logs. |

### 6.3 Break it on purpose

> Do this on a scratch branch called `experiment/break-it`. Never merge it. Delete it when you are done.

| Break | What I predicted | What the page showed | What the Network panel showed | What the terminal showed | Layer where the bug lives | Fix |
|---|---|---|---|---|---|---|
| (a) `fetch("/item")` (a missing letter) | The sensor list would fail to load because the API address is incorrect. | The sensor cards did not load correctly. | GET /item returned 404 Not Found. | Express logged the request and returned a 404. | Frontend / API connection | Changed /item back to /sensors. |
| (b) `express.json()` moved below the routes | Express would not read the JSON request body before the POST route ran. | Adding a sensor failed and showed an error. | POST /sensors returned 400 Bad Request. | The server showed a validation error because the request body was unavailable. | Express middleware | Moved express.json() above the routes. |
| (c) No `return` after the 400 | The route would continue after sending the validation response and might insert invalid data. | The page showed a validation error. | POST /sensors returned 400 Bad Request. | The terminal could show ERR_HTTP_HEADERS_SENT because the route continued after responding. | Backend / POST route | Added return after the 400 response. |
| (d) A wrong database address in `.env` | The server would not be able to connect to PostgreSQL. | The sensor list failed to load. | GET /sensors returned 500 Internal Server Error. | The terminal showed a database connection error. | Database connection / configuration | Restored the correct database address in .env. |

- **For break (c): what was in my database afterwards, and the SQL that found it:** The database contained a sensor record with an empty sensor_id, even though the API returned a 400 Bad Request. The POST route continued to the database INSERT because the return statement was missing.

### 6.4 My debug card

> Five steps, in order, that I follow when "something does not work". Write them in my own words, for MY project, naming the exact tools.

1. YOUR ANSWER HERE
2. YOUR ANSWER HERE
3. YOUR ANSWER HERE
4. YOUR ANSWER HERE
5. YOUR ANSWER HERE

- **Which single check splits the problem in half, and why:** YOUR ANSWER HERE

```text
(the terminal line from console.log(req.body) in my POST route, before I removed it)
```

### 6.5 Bug log

> At least one real bug that you did not plan, found while testing. Write "none" only if you truly found none, and say how you looked.

| # | What I saw | Layer | How I isolated it | Cause | Fix |
|---|---|---|---|---|---|
| 1 | Express showed EADDRINUSE: address already in use :::3000 and would not start. | Server / environment | Used the show PID command to see what it was then kill -9ed it | An existing server process was still running on that port. | killed the existing process and restarted the Express server. |

### 6.6 My Milestone 1 success criteria, re-checked

| Success criterion (copy from Milestone 1) | Met? | Evidence (a number, a time, a status code, a Console or SQL line) |
|---|---|---|
| 1. | A first-time user can identify the purpose of the Home page and find the Sensors page within 10 seconds. | Passed | Once you get to the home page the sidebar menu is clear and easy to navigate to and through |
| 2. | The Sensors page displays at least three clearly labelled sample sensor categories or readings, with every sample identified as demonstration data. | Partially met | The dashboard displays sensor records from PostgreSQL, and the interface has sample/demo labels. I still need to check all three categories and labels on the finished page. |
| 3. | The Home and Sensors pages work at 375px mobile and 1280px desktop without horizontal scrolling. | Passed | The pages properly scale to the Px changes I make |

### 6.7 Quality re-check

- [x] The live-region attributes from Milestone 2 are still in place (`aria-live` on the status, count, no-match and tally lines; `role="alert"` on the form message)
- [x] A refusal that comes from the server is shown in the form message line
- [x] Both pages still have a `<noscript>` message
- [x] No sideways page scroll at 375px
- [x] No red messages in the browser Console during normal use
- [x] Both pages validate (HTML)

```text
(the browser code scan from step 6.7: every command should print nothing)
Nothing was shown 
```
```text
(the server code scan from step 6.7: every command should print nothing)
Same here nothing was shown
```

- **375px:** Both Home and Sensors pages displayed correctly with no horizontal scrolling or cut-off content.
- **800px:** Both Home and Sensors pages displayed correctly with no horizontal scrolling or cut-off content.
- **1280px:** Both Home and Sensors pages displayed correctly with no horizontal scrolling or cut-off content.

> Embed your screenshots: `screenshots/final/home-validation.png`, `screenshots/final/core-validation.png`.

![Home page HTML validation](screenshots/final/Home-Validation.png)

![Sensors page HTML validation](screenshots/final/Core-validation.png)

---

## Part 7: Deploy and Verify (Outcome 11)

### 7.1 Checks before the final deploy

```text
(PORT=4000 npm start   or the Windows form: the line that proves the server still listens on the port from the environment)
(base) ➜  aa1-A00305272 git:(main) ✗ PORT=4000 npm start

> dashboard@1.0.0 start
> node index.js

◇ injected env (1) from .env
Server listening on port 4000
Server listening status: true
```
```text
(npm ls --depth=0)
base) ➜  aa1-A00305272 git:(main) ✗ npm ls --depth=0
dashboard@1.0.0 /Users/mattpheaton/aa1-A00305272
├── dotenv@18.0.10
├── express@5.3.0
├── nodemon@3.1.14
└── pg@8.23.1
```

| Check | Done? | Evidence |
|---|---|---|
| The port comes from process.env.PORT, with a fallback | Yes | index.js line 141: const PORT = process.env.PORT || 3000;. Tested using PORT=4000 npm start; terminal confirmed Server listening on port 4000. |
| Every secret has a name in .env.example, and no value in Git | Yes, based on the tracked-file check | .env.example contains PORT and DATABASE_URL. git ls-files returned no .env or node_modules entries. |
| package.json lists every package, and npm start works | Yes | npm ls --depth=0 listed dotenv, express, nodemon, and pg. npm start successfully started the server on port 4000. |
| No localhost address in any file the browser loads | Yes | grep -rn "localhost\|127.0.0.1" public/ returned no matches. |

### 7.2 Production database is up to date

- **Did schema.sql change after 4.9? What did I run, and what does SELECT count(*) show now:** No, schema.sql did not change after 4.9, so I did not need to run it again. I checked the production sensors table using SELECT COUNT(*), which returned 3 records.



### 7.3 The web service shows the finished project

| Setting | My value |
|---|---|
| Repository and branch | Matt120056/Smart-Mine-Operations-Dashboard — main |
| Build command | npm build |
| Start command | npm start |
| Environment variable names (never the values) | DATABASE_URL, PORT |

- **Live address:** https://smart-mine-operations-dashboard.onrender.com
- **The deploy that started when I merged the Connect Pull Request: did it finish without errors:** yes indeed it did

### 7.4 Verified live

```text
(curl -i of the live GET: status and the first line of the body)
Live GET:
HTTP status: HTTP/2 200
First line of body: [{"id":1,"sensorId":"GAS-001","type":"Gas",...}]
Result: PASS. The live API returned a JSON array containing three sensor records.
```
```text
(curl -i of a live POST, then a live DELETE of that same item)
Live POST:
HTTP status: HTTP/2 201 Created
Created sensor: SHOW-901
Database ID: 4
Result: PASS. The server accepted the new sensor and returned the created database record.

Live DELETE request

HTTP/2 204

Deleted sensor with database ID 4. This was the same sensor I created in the POST test.

Result: All three live API tests passed. The production API successfully retrieved, created and deleted sensor records.
```

- **What I did in the browser on the live site (load, search, add, remove, reload), and what I saw:** I opened the live Smart Mine Operations Dashboard on Render. The Home page loaded successfully, and I navigated to the Sensors page. The sensor records appeared on the page. I used the search field to find a sensor and checked that the results updated. I added a temporary test sensor and confirmed that it appeared in the sensor list. I then removed the test sensor and reloaded the page. The remaining sensor records were still displayed after reloading, showing that the application was retrieving saved information from PostgreSQL.
- **The log line on the Render dashboard for my own request (copy the line):** 
GET /sensors.html 

> Screenshots: `screenshots/final/live-home-1280.png`, `screenshots/final/live-core-375.png`, `screenshots/final/live-core-1280.png`, `screenshots/final/render-log.png`.

### 7.5 Cold start and failures

- **How many seconds the first request took after the service had been idle:** The first request took approximately 0.13 seconds (133 milliseconds). The live /sensors endpoint returned HTTP 200, confirming that the service was responding successfully.
- **Any deployment failure I met (build failure, crash on start, 502 or 503), what the log said, and how I fixed it. Write "none" and say how you checked if you had none:** None. I checked the Render deployment history and service logs for failed builds, startup crashes, and HTTP 502 or 503 errors. Everything was working correctly, and I did not find any deployment failures.

### 7.6 Plan B (only if something did not work)

> Fill this in only after one honest, documented attempt. Do not leave it to the last hour.

- **Which Plan B I used (B-1 another hosted PostgreSQL, B-2 no database, B-3 live site not working), or "none":** YOUR ANSWER HERE

- **What I tried, in order:** it worked
- **The exact error from the deploy log:** it worked
- **What I will show instead in the showcase:** it worked

---

## Part 8: Document and Ship (Outcome 12)

### 8.1 README

- **README link:** https://github.com/...
- **Proof that the "Running Locally" steps work from a clean clone (what I ran and what I saw):** YOUR ANSWER HERE

### 8.2 Future Work as issues

> At least three open issues, one for each item in the README's Future Work list. Say what already exists in the project to build on.

| Issue | Title | Which bucket from Milestone 1 (Should, Could or Won't) | What already exists to build on |
|---|---|---|---|
| | | | |
| | | | |
| | | | |

### 8.3 Screenshots

> Saved in `screenshots/final/` and embedded in my README. Tick each one. No secret may be visible in any of them.

- [ ] `live-home-1280.png`
- [ ] `live-core-1280.png`
- [ ] `live-core-375.png`
- [ ] `network-post-201.png` (the request, its payload and the 201 answer)
- [ ] `render-log.png`
- [ ] `db-select.png` (a SELECT of my table)
- [ ] `home-validation.png` and `core-validation.png`

### 8.4 Pull Requests, issues and release

**Issue Server (closed):** https://github.com/...
**Issue Database (closed):** https://github.com/...
**Issue Connect (closed):** https://github.com/...
**Issue Deploy (closed, live URL in the comment):** https://github.com/...
**Issue Docs (closed):** https://github.com/...
**Merged Pull Request, Server:** https://github.com/...
**Merged Pull Request, Database:** https://github.com/...
**Merged Pull Request, Connect:** https://github.com/...
**Merged Pull Request, Deploy:** https://github.com/...
**Merged Pull Request, Docs:** https://github.com/...
**Release v1.0.0:** https://github.com/...

### 8.5 History and safety

```text
(git log v0.2.0..HEAD --oneline | wc -l)
```
```text
(git log v0.2.0..HEAD --format='%ad' --date=short | sort -u | wc -l)
```
```text
(git tag)
```
```text
(git branch -a)
```
```text
(git ls-files | grep -E "^\.env$|node_modules"   must print nothing)
```
```text
(git log --all -p | grep -nE "postgres(ql)?://"   every line must be a fake example such as USER:PASSWORD)
```
```text
(git log --oneline --graph --all | head -30)
```

---

## Part 9: The Showcase (Outcome 12)

### 9.1 My showcase time

- **When I present in class (date and time):** YOUR ANSWER HERE
- **What I will bring and set up before my turn:** YOUR ANSWER HERE

### 9.2 My script

> What I will say and click in each section. Short notes, not sentences to read. The minutes add up to 20 to 30 in total.

| Section | Minutes | What I will say and show |
|---|---|---|
| 1. Opening | 1 | |
| 2. Live demo | 5 | |
| 3. One action through every layer | 4 | |
| 4. Code review | 7 | |
| 5. A bug found out loud | 2 | |
| 6. Deployment | 2 | |
| 7. Future Work and limits | 2 | |
| 8. Questions | 3 to 5 | |

- **My one-sentence problem statement:** YOUR ANSWER HERE
- **The files I will open in the code review, in order, and the one point I will make about each:** YOUR ANSWER HERE
- **The bug I will find out loud, and how I will isolate it:** YOUR ANSWER HERE

### 9.3 Ready checks

- [ ] The live site is awake (I opened it 5 minutes before)
- [ ] My tabs are ready: live page, Network panel, VS Code files, Render dashboard, SQL tool
- [ ] No secret value will appear on screen (I checked my `.env`, the Render environment panel and my terminal history)
- [ ] My database holds clean demo data
- [ ] I have a plan if the live site is down (run it locally and say so calmly)
- [ ] I have my laptop, my charger and a way to connect to the classroom screen

### 9.4 Rehearsal

- **Total time of my full run-through:** YOUR ANSWER HERE
- **What I cut or changed after the rehearsal:** YOUR ANSWER HERE

### 9.5 Where the Outcomes show

> One line each. This is also the table in your README. Add a line at the end of each Part (the guide reminds you), and finish Outcomes 1 to 6 here.

| Outcome | One line I will say about where it shows in my project |
|---|---|
| 1 | |
| 2 | |
| 3 | |
| 4 | |
| 5 | |
| 6 | |
| 7 | |
| 8 | |
| 9 | |
| 10 | |
| 11 | |
| 12 | |

---

## Part 10: Reflection

> Two to four sentences each, about your own project.

1. **Runtime:** YOUR ANSWER HERE
2. **Server and browser:** YOUR ANSWER HERE
3. **Database:** YOUR ANSWER HERE
4. **Integration:** YOUR ANSWER HERE
5. **Deployment:** YOUR ANSWER HERE
6. **Plan against result:** YOUR ANSWER HERE
7. **What next:** YOUR ANSWER HERE
8. **Tools (including any AI tool, and what I did myself):** YOUR ANSWER HERE

### Self-assessment

| Area | Points | My score | One line of justification |
|---|---|---|---|
| Plan, API spec and data model | 8 | | |
| Node project and Express server | 15 | | |
| Database and persistence | 12 | | |
| Connecting the front end | 10 | | |
| Testing and debugging | 10 | | |
| Deployment | 10 | | |
| Git, GitHub and README | 10 | | |
| Reflection and completeness | 5 | | |
| Showcase | 20 | | |

## Bonus (optional)

- **Level up (+3 for the first, +2 for a second):** which one, the code, and a proof: YOUR ANSWER HERE