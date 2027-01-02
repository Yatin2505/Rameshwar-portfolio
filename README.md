# Rameshwar-portfolio

Bilingual (Hindi + English) personal portfolio website of Rameshwar Dharamlal Katre, social worker and BJP karyakarta from Baihar and Paraswada, district Balaghat, Madhya Pradesh.

Built with the MERN stack: React (Vite) client, Express API and MongoDB (Mongoose).

## Run locally

```bash
npm run install:all   # installs root, server and client packages
npm run dev           # client: http://127.0.0.1:5173, API: http://127.0.0.1:5000
```

Production build (single server):

```bash
npm run build
npm start             # http://127.0.0.1:5000
```

## Database

- Without setup, the server starts a temporary in-memory MongoDB (`mongodb-memory-server`) and seeds content from `server/data/content.js`.
- For a persistent database, set `MONGODB_URI` in `server/.env` (for example a MongoDB Atlas connection string). The API seeds the `contents` collection on first run.
- API: `GET /api/health` and `GET /api/content`.
- Server port: `APP_PORT` (default `5000`), host `APP_HOST` (default `127.0.0.1`).

## Deploy on Vercel

``vercel.json`` configures the project for Vercel:

- Build: `client/` is built with Vite and served from `client/dist`.
- API: `api/content.js` and `api/health.js` are Node serverless functions. They return the content from `server/data/content.js`.
- Routing: all non-API paths go to `index.html`, so React Router pages work on refresh.
- Fallback: if `/api/content` fails, the client uses a bundled copy of the same content (`server/data/content.js`), so the site still renders.

Import the GitHub repo in Vercel and deploy. No environment variables are needed for the default setup. The Express + MongoDB server in `server/` is still used for local development and for Node hosting.

## Pages

`/` home, `/about`, `/work` (mudde and service areas), `/updates` (dated activities), `/media` (social links, press and photo gallery), `/contact`, `/disclaimer`. Hindi is the default language; the header toggle switches to English.

## Content and photos

- Updates, dates and photos come from the public Instagram profile [@rameshwarkatre](https://www.instagram.com/rameshwarkatre/) and the public Facebook page.
- Press items and event photos are credited to ETV Bharat and Public MP (18 September 2026 coverage) with links to the original reports.
- To add or edit content, update `server/data/content.js` and restart the server.
- Phone and email are kept as "coming soon" on the contact page until real details are provided.
