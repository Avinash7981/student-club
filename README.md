# Student Club

[Browse campus events](https://student-club-avinash7981.onrender.com)

Find campus events, register a team and track participation. The demo uses fictional registrations.

![Student Club — Students can compare event dates, venues and registration options in the sample catalog.](docs/screenshots/student-club.png)

*Students can compare event dates, venues and registration options in the sample catalog.*

## Technology stack

| Layer | Technology | Role |
| --- | --- | --- |
| Web client | React 18, TypeScript, React Router and Vite 5 | Event discovery, team forms and role-specific dashboards |
| API | Node.js, Express 4 and Zod | Route requests and validate submitted data |
| Data | MongoDB, Mongoose and mongodb-memory-server-core | Model organizers, participants, events and registrations |
| Identity | bcryptjs and JSON Web Tokens | Hash passwords and authenticate sessions |
| Reporting | ExcelJS, PDFKit and QRCode | Prepare attendance exports and check-in codes |
| Hosting | Render | Run the API, temporary demo database and static client together |

## How it works

The [client router](frontend/src/App.tsx) separates public event pages, student registration and organizer tools. Links use event slugs so a visitor can open an event directly. Registrations connect each event to a team leader, members and attendance state.

| Area | Entry point | Responsibilities |
| --- | --- | --- |
| Discovery | [Events](backend/src/routes/events.ts) | List published events and look up a slug |
| Team management | [Registrations](backend/src/routes/registrations.ts) | Submit and retrieve registrations |
| Attendance and reporting | [Controllers](backend/src/controllers/) | Record attendance and generate reports |
| Demo startup | [Launcher](backend/demo.cjs) | Create a fresh database and load fictional data before listening |

The launcher overrides the database URL for the demo process. It does not seed the separately configured development database.

## Try the demo

- Browse upcoming events, filter by category and open an event to see its schedule, venue and registration rules.
- To try an organizer view, choose the organizer sign-in and use the sample account `tech@college.edu` with the demo password `password123`.
- Use fictional details only. The demo database is shared and temporary. Records can be seen by demo organizers and disappear when the service restarts.

## Run locally

Use Node.js 22 and npm. The first run downloads a compatible MongoDB binary.

```sh
(cd frontend && npm ci && VITE_API_URL=/api npm run build)
cd backend
npm ci
npm run build
node demo.cjs
```

Open [localhost](http://localhost:5001/). Check [API health](http://localhost:5001/api/health) for the database connection and [published events](http://localhost:5001/api/events) for the seeded list.

## Project structure

The React and TypeScript frontend uses Vite. The Express API uses Mongoose, signed sessions and role-specific routes for organizers, administrators and students. The hosted launcher starts a fresh loopback-only MongoDB instance, seeds it and serves the frontend from Express.

For development against a separate MongoDB instance, configure `MONGODB_URI`, `JWT_SECRET`, `FRONTEND_URL` and `PORT` privately and use `npm run dev` in both folders. **The seed script clears existing organizers, registrations and events.** Run it only on a disposable database.

This project is for educational and internal campus use.

## Checks and troubleshooting

Open **Events** and check the four initial cards. Select a category, open one result and reload its detail URL. The event title and venue should remain available. The organizer sign-in screen is at `/auth/organizer/login`.

When the first startup is slow, check the MongoDB binary download and the API health response. Set `VITE_API_URL=/api` before building the hosted frontend. A client built with a localhost URL will look for the API on the visitor’s device.
