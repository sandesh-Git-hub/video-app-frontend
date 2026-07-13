# Video App — Frontend

A video streaming web application built as a portfolio project to demonstrate full-stack frontend development skills using modern React ecosystem tools.

## About This App

Video App is a demo streaming platform that replicates core features of real-world video services. The goal was to build something production-realistic — not just a CRUD app — by tackling challenges like adaptive video streaming, session-based authentication, client-side state persistence, and a responsive multi-page UI.

The project was developed entirely as a personal demo to showcase skills in React architecture, Redux state management, API integration, and component-driven UI design. It is intentionally scoped to be a focused, clean demonstration rather than a feature-complete product.

## What It Does

- **Authentication** — Login/logout with session cookie handling. Protected routes redirect unauthenticated users to `/login`. Session is validated on every page load via a `/authme` call.
- **Home Page** — A hero banner with dynamic content, plus horizontally scrollable carousels for "Top Picks" and a personalised "Favourite Movies" row.
- **Movie Details** — Full detail view with poster, long description (collapsible on mobile), rating, release year, runtime, and a similar movies carousel. Users can add or remove the movie from their favourites.
- **Video Playback** — In-browser adaptive bitrate streaming via [Shaka Player](https://shaka-player-demo.appspot.com/) using DASH/MPD manifests. The player runs fullscreen with an auto-hiding close button. **Note:** all movies play the same open-source demo video (sourced from Google APIs' public Shaka demo assets). This is intentional — using individual movie videos would risk copyright infringement, so a freely licensed stream is used uniformly across the app.
- **Search** — Real-time movie search with a dedicated results page.
- **Favourites** — Favourite movie IDs are persisted to `localStorage` via Redux so they survive page refreshes.
- **Pricing & About pages** — Supporting pages for a realistic multi-page app structure.
- **Error Handling** — A global Axios interceptor handles session expiry (401) and network failures, paired with React error boundaries to catch unexpected render-time crashes.

## Tech Stack

| Layer            | Library / Tool               |
| ---------------- | ---------------------------- |
| UI Framework     | React 19                     |
| Routing          | React Router DOM v7          |
| State Management | Redux Toolkit + React Redux  |
| HTTP Client      | Axios                        |
| Video Player     | Shaka Player v5 (DASH/MPD)   |
| Carousel         | React Slick + Slick Carousel |
| Styling          | SCSS (Sass)                  |
| Responsive Hooks | react-responsive             |
| Error Boundaries | react-error-boundary         |
| Linting          | ESLint 9                     |

## Project Structure

```
src/
├── components/
│   ├── banner/          # Hero banner on the home page
│   ├── header/          # Top nav, search bar, user profile dropdown
│   ├── footer/          # Site footer
│   ├── movieSlider/     # Horizontal carousel of movie cards
│   ├── contentImage/    # Image wrapper with fallback support
│   ├── mainLayout/      # Shared layout (header + footer) wrapping pages
│   ├── privateRoute/    # Auth guard — validates session, redirects if unauthenticated
│   └── errorBoundary/   # React error boundary wrapping page content
├── customHooks/
│   └── useIsMobile.js   # Returns true when viewport ≤ 768 px (via react-responsive)
├── pages/
│   ├── home/            # Landing page (banner + sliders)
│   ├── login/           # Email/password login form
│   ├── logout/          # Logout handler
│   ├── movieDetails/    # Movie detail view + similar movies
│   ├── searchResult/    # Search results page
│   ├── pricing/         # Pricing/plans page
│   ├── about/           # About page
│   ├── error/           # Network/server error page
│   └── player/
│       └── shakaPlayer.js  # Shaka Player integration
├── redux/
│   ├── store.js              # Store config; persists favourites to localStorage
│   ├── favouriteMoviesSlice.js
│   └── userInfoSlice.js
├── services/
│   ├── request.js       # Axios instance — base URL, credentials, response interceptor
│   └── service.js       # API calls: login, logout, getMovies, search, similar…
├── styles/              # Per-page and component SCSS files + global variables
└── utils/               # Shared helpers (duration formatter, screen size) and constants
```

## Getting Started

### Prerequisites

- Node.js 18+
- A running instance of the [Video App backend](https://localhost:3030) — or update `.env` with your own API URL

### Installation

```bash
npm install
```

### Environment Variables

A `.env` file is already included in the project root:

```env
HTTPS=true
REACT_APP_API_URL=https://localhost:3030
```

`HTTPS=true` runs the dev server over HTTPS to match the backend's cookie requirements. Update `REACT_APP_API_URL` if your backend runs on a different address.

### Running Locally

```bash
npm start
```

Opens at `https://localhost:3000`.

### Production Build

```bash
npm run build
```

Output goes to `build/` and is ready for static hosting.

## API Endpoints

| Method | Path                            | Description                              |
| ------ | ------------------------------- | ---------------------------------------- |
| POST   | `/login`                        | Authenticate user                        |
| POST   | `/logout`                       | End session                              |
| GET    | `/authme`                       | Validate current session / get user info |
| GET    | `/getmovies`                    | Fetch all movies                         |
| GET    | `/gettrendingmovies`            | Fetch trending movies                    |
| POST   | `/getsimilarmovies`             | Fetch movies with similar genres         |
| GET    | `/getSearchMovie?searchString=` | Search movies by title                   |

## Key Design Decisions

- **Session validation on every route**: `PrivateRoute` calls `/authme` on each render rather than caching the result in localStorage. This ensures stale sessions are caught immediately without storing tokens on the client.
- **Dual error boundary levels**: An error boundary inside `MainLayout` keeps the header and footer visible when a page crashes. A second boundary at the app root catches anything outside the layout.
- **Favourites persistence**: Only favourite content IDs (not full movie objects) are saved to `localStorage`, keeping the persisted payload small and decoupled from API response shape changes.
- **Axios interceptor owns auth routing**: The interceptor centrally handles 401 redirects to `/login` and network errors to `/error`, so individual service functions don't duplicate that logic.

---

_Built by Sandesh Prakash Sawant as a portfolio/demo project._
