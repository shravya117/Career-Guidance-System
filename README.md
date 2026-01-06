
# Career Guidance System

Career guidance system is a full-stack career guidance platform that blends a rich React interface with an Express API. Learners can explore curated role roadmaps, complete quick personality check-ins, and step inside augmented reality previews of different career paths.

## Features

- Immersive augmented reality briefing page with interactive mock-ups.
- Dynamic career exploration grid with domain filters and mentor actions.
- Guided five-question personality check-in with instant recommendations.
- Responsive navigation and polished visual system built on React Bootstrap.

## Tech Stack

- **Frontend:** React 18, React Bootstrap, React Router, Axios, CRACO.
- **Backend:** Node.js, Express, Mongoose (MongoDB Atlas).
- **Styling:** Custom CSS modules per page and component.

## Project Structure

```
Career-Guidance-System/
├── backend/           # Express server and data access
├── public/            # Static assets
├── src/               # React application
│   ├── components/    # Reusable UI pieces
│   ├── pages/         # Route-level views
│   └── App.js         # Application shell
└── README.md
```

## Prerequisites

- Node.js 18+ (Node 20 works with OpenSSL legacy flag).
- npm 8+.
- MongoDB Atlas cluster (or a local MongoDB URI).

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure backend environment variables in `backend/.env`:
   ```dotenv
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-host>/<database>
   CORS_ORIGIN=http://localhost:3001
   PORT=5001
   ```
   - Replace credentials with your Atlas user (for example, switch to your 'credentials').
   - Ensure the cluster host resolves publicly; otherwise use the direct `mongodb+srv://` provided by Atlas.

## Running the Project

Start each service in its own terminal window:

```bash
# Backend (from project root)
cd backend
node server.js

# Frontend (from project root)
set PORT=3001
set NODE_OPTIONS=--openssl-legacy-provider
npm start
```

- Frontend runs at `http://localhost:3001`.
- Backend runs at `http://localhost:5001`.
- The OpenSSL flag is required when using Node 17+ with the older webpack bundled in `react-scripts@3`.

## Available npm Scripts

| Command         | Description                                           |
| --------------- | ----------------------------------------------------- |
| `npm start`     | Starts the React dev server (requires env overrides). |
| `npm test`      | Runs tests with Jest in watch mode.                   |
| `npm run build` | Creates an optimized production build.                |
| `npm run eject` | Copies CRA configuration files for manual control.    |

## Testing

```bash
npm test
```

## Building for Production

```bash
npm run build
```

Bundle artifacts are placed in the `build/` directory and can be served by any static host. For a full-stack deployment, point your Node server to serve the build output and configure API routes under `/api/*`.

## Troubleshooting

- **MongoDB DNS errors:** Ensure the hostname in `MONGODB_URI` is correct and the Atlas IP access list allows your current IP.
- **`ERR_OSSL_EVP_UNSUPPORTED`:** Start the frontend with `NODE_OPTIONS=--openssl-legacy-provider` or downgrade Node to v16.
- **Port already in use:** Stop existing Node processes (`Get-Process node` on Windows) or change ports via environment variables.

## Deployment Notes

- Use environment-specific `.env` files or runtime secrets injection.
- Consider proxying API requests through the frontend dev server (`setupProxy.js`) or configure CORS as needed.
- For production, replace the temporary mock responses in the Express server with real MongoDB-backed controllers once the database connection is stable.
# Career-Guidance-System
 a89f4328cdbde0db5e620db6198a103f82b8c1c8
