# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
## Current Development Status

CareerPilot AI is currently under active development as a 30-day full-stack AI-powered career assistance project.

| Day | Milestone | Status |
|---|---|---|
| Day 1 | Project setup and frontend landing page | Completed |
| Day 2 | FastAPI, PostgreSQL and API integration | Completed |
| Day 3 | Firebase authentication and dashboard | Core development completed |
| Day 4 | Backend authentication and API security | Upcoming |

## Implemented Features

- Responsive landing page
- FastAPI backend
- PostgreSQL database connectivity
- Backend health monitoring
- Frontend-backend API integration
- Firebase user registration
- Firebase user login
- Password reset interface
- Personalized user dashboard
- Logout functionality
- Client-side protected routes
- Authentication state management
- React Router navigation

## Upcoming Features

- Secure backend authentication
- User profile management
- AI resume analysis
- Resume upload and parsing
- Job and internship discovery
- Intelligent job matching
- Skill gap analysis
- AI interview preparation
- Application tracking
- Admin dashboard

## Development Documentation

- [Development Log](docs/DEVELOPMENT_LOG.md)
- [System Architecture](docs/ARCHITECTURE.md)
- [API Documentation](docs/API_DOCUMENTATION.md)
- [Project Roadmap](docs/ROADMAP.md)
- [Issues and Solutions](docs/ISSUES_AND_SOLUTIONS.md)

## Project Screenshots

- [Day 1 – Project Initialization](docs/screenshots/day-01/)
- [Day 2 – Backend Development](docs/screenshots/day-02/)
- [Day 3 – Authentication and Dashboard](docs/screenshots/day-03/)

Screenshots captured after the original development day represent retrospective documentation of the project.

## Security

Firebase Authentication manages user credentials. Local environment files and private credentials must not be committed to the repository.

Backend Firebase token verification is planned for the next development milestone.
## Current Development Status

| Day | Development Milestone | Status |
|---|---|---|
| Day 1 | Project initialization and frontend landing page | Completed |
| Day 2 | FastAPI backend and PostgreSQL integration | Completed |
| Day 3 | Firebase authentication and user dashboard | Completed |
| Day 4 | Backend authentication and API security | Core development completed |
| Day 5 | PostgreSQL user profile management | Upcoming |

## Backend Authentication Features

- Firebase Admin SDK integration.
- Firebase ID token verification.
- Protected FastAPI endpoints.
- Reusable authentication dependency.
- Bearer token authentication.
- Token expiration and revocation handling.
- Disabled account detection.
- Axios authentication interceptor.
- Backend-verified user dashboard.
- Secure credential management.
- Authentication error handling.

## API Endpoints

| Method | Endpoint | Access |
|---|---|---|
| GET | / | Public |
| GET | /api/v1/health | Public |
| GET | /api/v1/health/db | Public during development |
| GET | /api/v1/auth/me | Protected |

## Authentication Architecture

React Frontend → Firebase Authentication → Axios Interceptor → FastAPI Backend → Firebase Admin SDK

## Security Practices

- Firebase service account credentials are stored outside the repository.
- Local environment files are excluded from Git.
- Firebase ID tokens are verified on the backend.
- Sensitive authentication credentials are not included in API documentation or exported Postman collections.
- Private API resources require authenticated requests.

## Development Screenshots

- [Day 1 – Project Initialization](docs/screenshots/day-01/)
- [Day 2 – Backend Development](docs/screenshots/day-02/)
- [Day 3 – Firebase Authentication](docs/screenshots/day-03/)
- [Day 4 – Backend Authentication and API Security](docs/screenshots/day-04/)

## Upcoming Development

Day 5 will focus on PostgreSQL user profile management, SQLAlchemy models, Alembic migrations and authenticated user profile APIs.