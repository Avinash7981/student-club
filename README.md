# Student Club

[Browse campus events](https://student-club-avinash7981.onrender.com)

Student Club brings campus event discovery, team registration and attendance tracking into one application. The public demo starts with four example events and fictional team registrations.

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
