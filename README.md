# MedPulse

MedPulse is a modern medical information portal built as a student frontend project.
It includes a public promotional website and a SPA-style admin panel.

## Stack

- Next.js App Router
- React + TypeScript
- Zustand with persisted state
- TailwindCSS
- Lucide React icons
- Recharts analytics
- Sonner notifications
- Local mock data

## Features

### Public website

- Home page with branded hero section
- Services catalog with realtime search and filters
- Medical articles page
- Contact form with loading state and toast notification
- Responsive navigation
- Custom 404 page

### Admin panel

- Simulated authorization
- Dashboard with analytics chart
- Services CRUD
- Patients CRUD
- Appointment status management
- Content section with table/card layout switch
- Settings section with dark theme toggle
- Zustand store and localStorage persistence

## Creative elements

- Glassmorphism panels
- Smooth hover micro-interactions
- Floating animation
- Realtime search
- Filters
- Dark theme
- Layout switching
- Toast notifications
- Skeleton loader
- Custom 404 state

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

The dev script uses webpack mode to avoid Turbopack path tracing issues on
Windows user folders with non-ASCII characters.

Admin panel: `http://localhost:3000/admin`.

## Build

```bash
npm run build
npm run start
```

## GitHub/GitLab

Create an empty remote repository and push:

```bash
git init
git add .
git commit -m "Initial MedPulse portal"
git branch -M main
git remote add origin <repository-url>
git push -u origin main
```
