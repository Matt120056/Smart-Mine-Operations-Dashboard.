# Smart Mine Dashboard


## Live Demo

https://smart-mine-operations-dashboard.onrender.com

> The free service sleeps after 15 minutes without a visit. The first visit after that can take about a minute. Say so here, and write the date your free database expires (30 days after you created it). created on december 14th 2026 expires on jan 13th 2027

## Features

> Only what really works. One line each. Be honest about marks that are not saved.
viewing, searching, adding, and deleting sensor records.

- YOUR TEXT

## Built With

- HTML5, CSS3 and plain JavaScript (the browser)
- Node.js and Express (the server)
- PostgreSQL (the database)
- dotenv, pg
## API

> The table from your notebook 1.1, as it really works now.

| Method and path | What it does | Success | Errors |
|---|---|---|---|
| GET /snesors | Returns all sensors as a JSON array. Returns an empty array if there are none. | 200 - JSON array | 500 — {"message":"Could not load sensors. Please try again."} |
| POST /sensors | Creates a sensor using sensorId, type, location, reading, and description. | 201 — JSON object containing the new sensor, generated ID, default status, and maintenance flag. | 400 — Validation error message. 500 — {"message":"Could not save the sensor. Please try again."} |
| DELETE /sensors/:id | Deletes a sensor using its database ID. | 204 — Empty response body. | 500 — {"message":"Could not remove sensor. Please try again."} |

## Database

> Table name, one line on each column, and the file that creates it (`schema.sql`).
The database contains one table called sensors, created by database/schema.sql.

id: Unique primary key generated automatically.

sensor_id: Unique sensor identifier; required.

type: Type of sensor; required.

location: Physical location of the sensor; required.

status: Sensor status; defaults to Online.

reading: Sensor measurement between 0 and 1000; required.

needs_maintenance: Indicates whether maintenance is required; defaults to false.

description: Description of the sensor; required.

## Running Locally

> Numbered steps that a stranger can follow. Test them on a clean clone.

1. ## Running Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/Matt120056/Smart-Mine-Operations-Dashboard.git
   cd Smart-Mine-Operations-Dashboard
   ```

2. Install the project dependencies:

   ```bash
   npm install
   ```

3. Create a local environment file:

   ```bash
   cp .env.example .env
   ```

4. Open `.env` and replace the example `DATABASE_URL` with your own PostgreSQL connection string. Keep your database credentials private.

5. Create an empty PostgreSQL database for the project.

6. Run the database schema against the empty database to create the `sensors` table:

   ```bash
   psql -d your_database_name -f database/schema.sql
   ```

7. Start the application:

   ```bash
   npm start
   ```

8. Open the application in your browser:

   ```text
   http://localhost:3000
   ```

9. Open the Sensors page and test viewing, searching, adding, and deleting sensor records.

## Project Structure

```text
## Project Structure

```text
Smart-Mine-Operations-Dashboard/
├── database/
│   ├── schema.sql
│   └── seed.sql
├── public/
│   ├── app.js
│   ├── data.json
│   ├── home.js
│   ├── index.html
│   ├── sensors.html
│   └── styles.css
├── UI/
│   ├── abstract.md
│   ├── README.md
│   ├── storyboard.txt
│   ├── Studio_ProjectSC.pdf
│   └── wireframe.txt
├── db.js
├── index.js
├── validateItem.js
├── package.json
├── package-lock.json
├── .env.example
└── README.md
```
```

## How This Project Uses Each Course Outcome

> One row per Outcome. Name the file, feature or screenshot that shows it.

| Outcome | Where it shows in this project |
|---|---|
| 1. HTTP, Git, GitHub, DevTools | Express API routes, Git commits and branches, GitHub repository, and browser DevTools testing. |
| 2. Planning and scoping | project.md, Final_ProjectMD.md, UI wireframes, storyboard, and project planning documents. |
| 3. Semantic HTML, forms, accessibility | public/index.html, public/sensors.html, form labels, validation messages, and accessibility features such as live regions. |
| 4. CSS and responsive design | public/styles.css, responsive layouts, and mobile and desktop testing. |
| 5. JavaScript, DOM, events | public/app.js and public/home.js handle form submissions, search, button events, and page updates. |
| 6. Async JavaScript, fetch, JSON | public/app.js uses fetch() to communicate with the API and handle JSON responses. |
| 7. Node.js | index.js, db.js, and validateItem.js run on Node.js. |
| 8. Express |index.js creates the Express server, serves static files, and defines the sensor API routes. |
| 9. Database | PostgreSQL, database/schema.sql, database/seed.sql, and db.js. |
| 10. Integration and debugging | The frontend, Express API, and PostgreSQL database work together. Testing included curl, browser DevTools, and server logs. |
| 11. Deployment | The application is deployed on Render with a hosted PostgreSQL database. |
| 12. Presentation and documentation | README.md, project screenshots, GitHub repository, and the final showcase presentation. |

## Testing

> Where the test plan and results are (notebook parts 1.3 and 6.1), and how many tests passed.

## Known Limitations

> What does not work yet, or works only in the browser. Honest and short.

- The other side bar options on the site are still jjust placeholders, no js routing yet

## Future Work

> Prioritised, most important first. For each item, say what already exists to build on.

User accounts and role-based access: Add secure login and different access levels for administrators and regular users. The existing Express server, API routes, and PostgreSQL database provide a foundation for adding authentication and user roles.

Historical sensor readings: Store previous sensor measurements so users can view changes over time. The existing sensors table stores current readings and can be extended with a separate sensor_readings table linked to each sensor.

Sensor alerts and notifications: Notify users when readings exceed safe limits or a sensor needs maintenance. The existing reading, status, and needs_maintenance fields provide a starting point for alert conditions.

Maintenance tracking: Add maintenance records, dates, and notes for individual sensors. The existing needs_maintenance field can help identify sensors that require attention.

Advanced filtering and reporting: Allow users to filter sensors by type, location, and status and generate reports. The existing sensor search and database records provide a starting point for these features.

## Screenshots

> Embed your screenshots from `screenshots/final/`.

/Users/mattpheaton/aa1-A00305272/screenshots/final

## Author

Matt Pheaton. Studio Project 1, CMP3321 Web Development I.


