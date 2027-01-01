# Football League Management API

A REST API for managing football squads, venues and fixtures with **Node.js, Express and MongoDB**. Register two teams, schedule a match and record the final score. When you list fixtures, Mongoose expands the team and stadium references so you can read the names without making separate requests.

[Run locally](#run-locally) · [API reference](#api-reference) · [Try a fixture](#try-a-fixture) · [Screenshots](#screenshots)

## Run locally

Use Node.js 22.12 or newer and a running MongoDB instance.

```sh
git clone https://github.com/ashutosh24bai10250/Football_league_management.git
cd Football_league_management
npm ci
```

Create a file named `.env` beside `server.js` with these local development values. For MongoDB Atlas, replace the URI locally and keep credentials out of Git.

```dotenv
MONGO_URI=mongodb://127.0.0.1:27017/football_league
PORT=5000
```

Run `node server.js`. Once MongoDB connects, open [the teams endpoint](http://localhost:5000/api/teams). An empty database returns an empty list inside the response.

## API reference

Each collection supports **GET** to list records and **POST** to create one. Append `/:id` to **GET** a single record, **PUT** changes or **DELETE** it. Send JSON bodies with `Content-Type: application/json`.

| Collection | Required on creation | Other fields |
| --- | --- | --- |
| `/api/stadiums` | name, city, capacity | surface |
| `/api/teams` | name, city | founded, stadium |
| `/api/coaches` | name, nationality | experience, team |
| `/api/players` | name, age | position, nationality, jerseyNumber, team |
| `/api/matches` | homeTeam, awayTeam, date | stadium, homeScore, awayScore, status |

## Try a fixture

1. In Postman, send `POST http://localhost:5000/api/teams` with `{"name":"FC Barcelona","city":"Barcelona"}`. Repeat with `{"name":"Real Madrid","city":"Madrid"}`. Copy each team's `data._id` from the responses.
2. Send `POST /api/matches` with the following body, replacing both placeholders with those IDs.

```json
{
  "homeTeam": "<Barcelona ID>",
  "awayTeam": "<Madrid ID>",
  "date": "2027-04-10T18:00:00Z"
}
```

3. The new fixture starts at 0–0 with status `Scheduled`. Copy its `data._id` and send `PUT /api/matches/<match ID>` with `{"homeScore":3,"awayScore":2,"status":"Completed"}`.
4. Call `GET /api/matches` to check the score and both team names. A fixture can also be marked `Cancelled`.

## Screenshots

**Recording a 3–2 result** · Postman shows the submitted score and the API's `201 Created` response.

![POST request creating a completed match with a 3–2 score](create-match.png)

**Reading fixtures** · The response includes the Barcelona and Real Madrid team records.

![GET request returning populated team details for a fixture](list-matches.png)

**Inspecting coaches** · MongoDB Compass shows the stored coaches and their team references.

![Coach records with nationality, experience and team references](coaches.png)

## Code structure

`server.js` loads the environment, connects through `config/db.js` and mounts the five routers. Files in `routes/` map HTTP requests to `controllers/`, which query the Mongoose schemas in `models/`.

This project is intended for local development. The endpoints have no authentication, and the repository does not include an automated test suite.

