# St Mary’s Urban Mobility Hub

A responsive React front-end for CPS4006 Assessment 1. It includes static travel guidance, travel-mode information, a fare/time/carbon estimator, a local journey planner, live TfL line status and BikePoint data with fallback content, local-storage persistence, favourites, alert preferences and sustainability goal tracking.

## Run locally

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

Open the local address printed by Vite (normally `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The deployable output is placed in `dist/`.

## Live TfL data

The app calls the public TfL Unified API directly from the browser. TfL recommends registering an application key for sustained use. To add credentials, extend `src/pages/Live.jsx` to append `app_key` (and, if supplied, `app_id`) as query parameters. The application already falls back to labelled demonstration data if the API is unavailable or blocked.

## Features mapped to the brief

- Multiple routes/views and responsive navigation
- Travel-mode benefits and limitations
- Cost, time, convenience and carbon comparison
- Predefined local journey planner and input persistence
- Live service status and cycle-hire availability via TfL
- Favourite journeys, preferred mode/time and custom alert preferences
- Sustainability comparison visualisation and weekly goal tracking
- Semantic HTML, keyboard focus styling, skip link, labels and responsive layout

## Suggested Git workflow

Create a private repository and commit this project in stages. Do not fabricate commit history. Example future commits:

1. `chore: initialise Vite React project`
2. `feat: add responsive layout and travel mode pages`
3. `feat: implement journey comparison and local persistence`
4. `feat: integrate TfL line status and BikePoint endpoints`
5. `feat: add dashboard and sustainability tracking`
6. `fix: improve mobile navigation and accessibility`
7. `docs: add testing notes and project documentation`

## Important academic note

Review, test and adapt the implementation so that you can explain every design and technical decision. Add your own screenshots, test evidence, evaluation and genuine Git history before submitting.
