# SmartRoute Guardian

A responsive travel awareness dashboard built with React, Vite, and Express. The first version includes route planning and comparison, route explanation, an optional Gemini travel assistant, an SOS confirmation flow, local Guardian Circle and trusted contacts, community reports, and journey history.

## Run locally

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and optionally add `GEMINI_API_KEY`.
4. Run `npm run server` in one terminal and `npm run dev` in another.
5. Open the local Vite URL printed by the dev command.

The Express API runs on port 4000 by default. Vite proxies `/api` requests to it. Gemini calls are made server-side; the API key is never sent to the browser.

## Data and service notes

- Route lookup uses OpenStreetMap Nominatim and OSRM public endpoints. Public service limits apply; configure a suitable documented provider for production.
- Weather uses Open-Meteo when the user explicitly shares their location or plans a route.
- Map tiles are displayed from OpenStreetMap only after a route has been planned.
- Community list entries visible before user submissions are labelled sample data. User-entered reports and journey history are stored in browser local storage.
- Contacts and circle members are also local placeholders. Invitation links, notifications, shared live location, arrival escalation, and backend persistence are not implemented in this first version.
- The heuristic route score uses only estimated route distance and time. It does not include verified incidents, weather, traffic, or guarantee safety.
- SOS is a confirmation interface only. It does not send alerts or contact emergency services; users needing immediate help should call their local emergency number.

## Environment

`GEMINI_API_KEY` — optional server-side key for Google Gemini.
`PORT` — optional API server port, default `4000`.
