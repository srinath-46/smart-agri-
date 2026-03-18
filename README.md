# Smart Agri - Plant Disease Detection & Climate Monitoring

Full-stack application for plant disease diagnosis via AI image analysis, climate data tracking, and multilingual support (EN, HI, TA, KN, TE).

## Tech Stack

- **Backend**: Node.js/Express, lowdb, AI services (Groq?), weather API
- **Frontend**: Next.js 14+ (App Router), TypeScript, Tailwind CSS, i18next
- **Features**: Plant scan, disease diagnosis, climate dashboard, history, weekly summaries

## Prerequisites

- Node.js >=18
- GitHub account

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/srinath-46/smart-agri-.git
cd smart-agri-
```

### 2. Install dependencies & Build

```bash
npm install  # Root (runs frontend/backend installs via scripts)
npm run build
```

### 3. Environment Setup

Create `.env` in backend/ with API keys:

```
GROQ_API_KEY=your_groq_key
WEATHER_API_KEY=your_weather_key
```

### 4. Seed Data (optional)

```bash
cd backend
node seedClimate.js
```

### 5. Run Development

```bash
npm run start  # Backend
# In another terminal:
cd frontend && npm run dev
```

Production: `npm run build && npm start` (backend serves frontend build).

## Project Structure

```
.
├── backend/          # Express API, models, services, uploads
├── frontend/         # Next.js app
├── package.json      # Monorepo scripts
├── README.md
└── .gitignore
```

## API Endpoints

- `POST /api/scan` - Upload plant image for disease detection
- `GET /api/climate` - Climate data & weekly summaries
- `GET /api/history` - Scan history

## Scripts

- `npm run build` - Full build
- `backend/scripts/` - Tests, diagnosis, seeding

## Deployment

Ready for Vercel (frontend) + Render/Heroku (backend) or Docker.

## License

MIT
