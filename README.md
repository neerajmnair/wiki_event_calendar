# Wiki NITC Event Calendar

A web-based event calendar for Wiki NITC that displays historical and upcoming events stored in the MediaWiki Cargo **Events** table.

The application uses **Hono** as a backend API layer to fetch and transform event data before serving it to the frontend.

---

## Features

- 📅 Interactive calendar powered by FullCalendar
- 🔍 Search events by title
- 📖 Event details modal
- 🔗 Direct link to the corresponding Wiki page
- 🌐 Fetches live event data from the Wiki NITC Cargo API
- ⚡ Hono backend for API handling

---

## Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript
- FullCalendar

### Backend
- Node.js
- Hono
- TypeScript

### Data Source
- MediaWiki Cargo API

---

## Project Structure

```
eventCalendar/
│
├── public/
│   ├── index.html
│   ├── app.js
│   └── style.css
│
├── src/
│   └── index.ts
│
├── package.json
├── tsconfig.json
└── README.md
```

---

## Architecture

```
Browser
    │
    ▼
Hono Backend
    │
    ▼
MediaWiki Cargo API
    │
    ▼
Cargo Events Table
```

The frontend communicates only with the Hono backend. Hono fetches event data from the MediaWiki Cargo API, transforms it into FullCalendar's event format, and returns it to the frontend.

---

## API

### GET `/api/events`

Returns all events in a format directly consumable by FullCalendar.

Example response:

```json
[
  {
    "title": "2005:FOSSMeet",
    "start": "2005-02-26",
    "extendedProps": {
      "description": "...",
      "organizer": "...",
      "type": "Conference"
    }
  }
]
```

---

## Data Flow

```
Browser

↓

GET /api/events

↓

Hono Backend

↓

MediaWiki Cargo API

↓

Transform Event Data

↓

FullCalendar
```

---
