# Streamify

Streamify is a simple music streaming app with:

- a **Bun + Express** backend that lists and streams audio files from `assets/`
- a **React + Vite** frontend that fetches tracks and plays them in the browser

## Project structure

- `assets/` - audio files served by the backend
- `backend/` - API server
- `frontend/` - web client

## Running locally

### 1. Start the backend

```bash
cd backend
bun install
bun run dev
```

The backend runs on `http://localhost:3000`.

### 2. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on Vite's default dev server, usually `http://localhost:5173`.

## API

- `GET /api/music` - list available audio files
- `GET /api/music/:id` - stream a track by its 1-based index

