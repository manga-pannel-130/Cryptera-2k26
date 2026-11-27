# CRYPTERA 2K26

A responsive React site for the CRYPTERA 2K26 technical festival at Coimbatore Institute of Technology. The project recreates the Cryptera event experience with a purple and cyan visual system, animated sections, locally stored event and sponsor artwork, an interactive schedule, and a small optional registration/contact API.

The frontend is the main experience. Most event listings, workshops, sponsor details, timeline entries, and participant reviews are sample content bundled with the client; API-backed events are used by the event detail, account, registration, and contact flows.

## Features

- Animated landing page with a Spline 3D hero scene, scroll-reveal content, event and workshop highlights, sponsor cards, testimonial carousel, and contact form.
- Event listings grouped by technical, flagship, workshop, and non-technical categories. The active category is reflected in the URL (for example, `/events?category=WORKSHOPS`). Event cards open detail dialogs.
- Two-day event timeline with a day selector and illustrated schedule cards.
- Event detail pages, account registration/login, a protected user dashboard, and JWT-protected event registration backed by the API.
- Shared site navigation and attribution footer across routes.
- Local artwork under `public/images/` and the Spline scene at `public/scene.splinecode`, so site imagery does not depend on third-party image hosts.

## Routes

| Path | Purpose |
| --- | --- |
| `/` | Landing page: hero, about, hackathon, workshops, sponsors, community reviews, and contact form |
| `/events` | Filterable event and workshop listings; accepts a `category` query parameter |
| `/events/:id` | API-backed event detail and registration |
| `/eventtimeline` | Two-day event schedule |
| `/register` | Create an account |
| `/login` | Sign in |
| `/dashboard` | Current user profile and registered events |

The navigation links on interior pages return to the matching section of the home page. The shared footer credits this as a UI/UX clone of the original Cryptera website, entirely built by Vishal Madhav.

## Technology

- Frontend: React 19, TypeScript, React Router, Vite, Axios, Three.js and Spline (`@splinetool/react-spline`).
- Backend: Express 5, TypeScript, Mongoose/MongoDB, bcrypt password hashing, and JWT authentication.
- Styling and motion: project CSS in `src/` (including `src/clone.css`, `src/site.css`, and `src/App.css`) and shared animation utilities in `src/utils/animations.ts`.

## Requirements

- Node.js and npm.
- MongoDB for API-backed account, event, and contact flows.

## Run locally

### Frontend

From the repository root:

```bash
npm install
npm run dev
```

Vite serves the client at `http://localhost:5173` by default. The frontend uses `http://localhost:5000/api` unless `VITE_API_URL` is set in a root `.env` file:

```dotenv
VITE_API_URL=http://localhost:5000/api
```

### Backend

In a second terminal, install the server dependencies and start the development server:

```bash
cd server
npm install
npm run dev
```

Create `server/.env` before starting the API:

```dotenv
MONGO_URI=mongodb://127.0.0.1:27017/cryptera
JWT_SECRET=replace-with-a-long-random-secret
PORT=5000
```

`MONGO_URI` and `JWT_SECRET` are required by the current server implementation. `PORT` is optional and defaults to `5000`. The API connects to MongoDB before mounting its routes and accepting requests. CORS is currently configured for localhost ports `5173`–`5175` (localhost and `127.0.0.1`).

## Commands

Run from the repository root unless noted:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check project references and create the production frontend build in `dist/` |
| `npm run preview` | Preview the built frontend locally |
| `npm run lint` | Run ESLint over the project |
| `cd server && npm run dev` | Start the API with `ts-node-dev` |
| `cd server && npm run build` | Compile the API into `server/dist/` |
| `cd server && npm start` | Start the compiled API from `server/dist/server.js` |

## API overview

The API base path defaults to `http://localhost:5000/api` and can be changed using the frontend's `VITE_API_URL` variable.

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/auth/register` | Public | Create a user and return a JWT |
| `POST` | `/auth/login` | Public | Authenticate and return a JWT |
| `GET` | `/users/me` | Bearer token | Return the current profile and event registrations |
| `GET` | `/events` | Public | List database events |
| `GET` | `/events/:id` | Public | Fetch one database event |
| `POST` | `/events/:id/register` | Bearer token | Register the authenticated user for an event |
| `POST` | `/contact` | Public | Validate and save a contact message |
| `GET` | `/healthz` | Public | Health check for hosting platforms |

For protected endpoints, send `Authorization: Bearer <token>`. The destructive event seed route is available only when the API runs outside production. Contact submissions are accepted, but there is no public endpoint to list them.

## Deploying to Render

The root `render.yaml` defines a free static frontend and a free Node API service. Create a Render Blueprint from this repository and provide `MONGO_URI` through Render's secret-variable prompt; the Blueprint generates a `JWT_SECRET`. The frontend is configured to use `https://cryptera-api.onrender.com/api`, and the API allows `https://cryptera-web.onrender.com`. If you choose different service names or custom domains, update `VITE_API_URL` and `FRONTEND_ORIGIN` to match before deploying. The static site includes a rewrite to support direct loads of React Router routes. Free API instances sleep after 15 minutes without requests and can take about a minute to wake up.

Use a production MongoDB database and a database user with only the required privileges. Never add database credentials to `render.yaml` or a `VITE_` variable.

## Project layout

```text
src/
  components/   Shared navigation, footer, event cards, and 3D scene wrappers
  contexts/     Authentication context
  data/         Bundled event groups and two-day timeline content
  pages/        Home, event listings/details, timeline, login, register, dashboard
  utils/        Animation and form-validation helpers
server/
  controllers/  Authentication, user, event, and contact handlers
  middlewares/  JWT authentication middleware
  models/       Mongoose user, event, and contact schemas
  routes/       Express API routes
public/
  images/       Local event, sponsor, speaker, and brand imagery
  scene.splinecode  Local interactive hero scene
```

## Content notes

The home-page event highlights, sponsor display, reviews, and schedule are presentation content maintained in the frontend. The event API uses a separate MongoDB collection and its own sample seed records, so frontend sample listings and API event records are not automatically synchronized. Update `src/data/siteData.ts` and the relevant page data when changing the visible listings or timeline.
