# CareerPilot AI – Development Log

**Project:** CareerPilot AI  
**Start Date:** 1 December 2026  
**Duration:** 30 Days  
**Developer:** Saniya Harshal Mahajan  
**Project Type:** Full-Stack AI Web Application

## Day 1 – 1 December 2026

### Objective
Set up the development environment and establish the frontend foundation.

### Tasks Completed
- Installed and configured development tools.
- Configured Git and GitHub.
- Created the project repository.
- Created the PostgreSQL database.
- Configured Postman workspace.
- Initialized React, TypeScript and Vite.
- Configured Tailwind CSS.
- Installed frontend dependencies.
- Developed a responsive landing page.
- Successfully completed ESLint and production build testing.
- Committed and pushed frontend source code.

### Challenges Faced
- Python launcher configuration issue.
- Insufficient C drive storage.
- Vite dependency optimization error.
- Incorrect Git remote URL during initial setup.

### Solutions
- Used the working Python 3.12 installation.
- Freed disk storage.
- Restored successful frontend compilation.
- Corrected the Git remote configuration.

### Learning Outcomes
- React project initialization.
- Tailwind CSS configuration.
- Git version control.
- Frontend development workflow.
- Environment setup and troubleshooting.

### Result
Frontend foundation completed and uploaded to GitHub.

---

## Day 2 – 2 December 2026

### Objective
Develop the backend foundation and establish full-stack connectivity.

### Tasks Completed
- Created Python virtual environment.
- Installed and verified backend dependencies.
- Created modular FastAPI architecture.
- Developed REST API endpoints.
- Configured CORS middleware.
- Configured environment variables.
- Connected FastAPI to PostgreSQL using SQLAlchemy and Psycopg.
- Tested API endpoints through Swagger and Postman.
- Created Axios API service.
- Connected React frontend with FastAPI.
- Displayed backend and database connection status.
- Exported the Postman collection.
- Committed and pushed source code to GitHub.

### Challenges Faced
- Backend package installation was interrupted.
- Python database engine import error.

### Solutions
- Re-executed package installation and verified dependencies.
- Corrected the database module and verified the engine import.

### Learning Outcomes
- Python virtual environments.
- FastAPI REST API development.
- PostgreSQL database connectivity.
- SQLAlchemy ORM fundamentals.
- Environment variable management.
- CORS configuration.
- API testing using Postman.
- Frontend–backend integration.

### Testing Results
- Python dependency check: Passed.
- Root API: Passed.
- Backend health API: Passed.
- Database health API: Passed.
- Frontend–backend connectivity: Passed.
- GitHub push: Successful.

### GitHub Commit
9df3d83

### Remaining Verification
- Final frontend lint and production build results.
- Repository cleanup.
- Verification that private credentials are excluded from Git.

### Result
Full-stack application foundation successfully established.

### Next Milestone
Firebase Authentication and user management.
---

# Day 3 – Firebase Authentication and User Dashboard

**Development Date:** 3–4 December 2026  
**Objective:** Implement a functional user authentication system using Firebase Authentication and React Router.

## Tasks Completed

- Created and configured the CareerPilot AI Firebase project.
- Enabled Email/Password authentication.
- Installed Firebase SDK and React Router.
- Configured Firebase environment variables.
- Implemented Firebase initialization.
- Developed a reusable authentication service.
- Implemented authentication context and provider.
- Created a custom useAuth hook.
- Developed the user registration page.
- Developed the login page.
- Developed the forgot password page.
- Created a personalized user dashboard.
- Implemented logout functionality.
- Developed protected route components.
- Configured React Router navigation.
- Updated landing page navigation buttons.
- Successfully tested registration, login and dashboard access.

## Technologies Used

- React
- TypeScript
- Firebase Authentication
- React Router DOM
- Tailwind CSS
- Lucide React
- Git and GitHub

## Authentication Features

| Feature | Status |
|---|---|
| User registration | Tested successfully |
| User login | Tested successfully |
| Dashboard access | Tested successfully |
| Password visibility toggle | Implemented |
| Password validation | Implemented |
| Forgot password | Implemented |
| Logout | Implemented |
| Protected routes | Implemented |
| Session persistence | Implemented; final testing pending |
| Error handling | Implemented |

## Challenges Faced

Encountered TypeScript error TS1192 while importing the ProtectedRoute component into App.tsx.

## Solution

Added an explicit default export to ProtectedRoute.tsx and ensured that the import statement in App.tsx matched the export convention.

## Learning Outcomes

- Firebase Authentication integration with React.
- Authentication state management using React Context.
- Custom React hooks.
- Client-side route protection.
- React Router navigation.
- Environment variable management.
- Asynchronous authentication operations.
- Authentication error handling.
- TypeScript default and named exports.

## Results

Users can successfully register, log in and access a personalized dashboard. The application now has an authentication foundation for future career management modules.

## Current Limitations

- Backend Firebase ID token verification is not yet implemented.
- PostgreSQL user profile integration is pending.
- Career dashboard modules are currently placeholders.
- Remaining authentication test cases require final verification.

## Next Development Milestone

Day 4 – Backend Authentication and API Security using Firebase Admin SDK and FastAPI.
---

# Day 4 – Backend Authentication and API Security

**Development Date:** 11–12 December 2026

## Objective

Implement secure backend authentication using Firebase Admin SDK, FastAPI and Firebase ID token verification.

## Tasks Completed

- Installed Firebase Admin SDK version 7.8.0.
- Verified Python dependency compatibility.
- Updated requirements.txt.
- Configured Firebase service account credentials.
- Stored private credentials outside the GitHub repository.
- Updated backend environment configuration.
- Updated Pydantic settings.
- Implemented Firebase Admin initialization.
- Implemented duplicate initialization prevention.
- Developed Firebase ID token verification.
- Implemented authentication exception handling.
- Created a reusable FastAPI authentication dependency.
- Developed a protected authentication API endpoint.
- Created a Pydantic authentication response schema.
- Integrated the authentication router with FastAPI.
- Implemented an Axios authentication interceptor.
- Developed the VerifiedUser React component.
- Integrated backend identity verification into the dashboard.
- Tested invalid authentication tokens.
- Successfully tested authenticated access using Postman.
- Collected development screenshots.

## Technologies Used

- Python
- FastAPI
- Firebase Admin SDK
- Firebase Authentication
- Pydantic
- React
- TypeScript
- Axios
- Tailwind CSS
- Postman

## New Files Created

- backend/app/core/firebase.py
- backend/app/core/security.py
- backend/app/api/auth.py
- backend/app/schemas/auth.py
- frontend/src/components/VerifiedUser.tsx

## Existing Files Updated

- backend/app/core/config.py
- backend/app/main.py
- backend/.env
- backend/.env.example
- backend/requirements.txt
- frontend/src/services/api.ts
- frontend/src/pages/Dashboard.tsx

## Testing Results

| Test | Result |
|---|---|
| Firebase Admin installation | Passed |
| Firebase configuration | Passed |
| Firebase initialization | Passed |
| Duplicate initialization prevention | Passed |
| Security module import | Passed |
| Invalid token rejection | Passed |
| Protected endpoint registration | Passed |
| Dashboard backend verification | Passed |
| Genuine token authentication | Passed |
| Expired token handling | Implemented; testing pending |
| Revoked token handling | Implemented; testing pending |

## Challenges Faced

1. Firebase credentials file was initially not found.
2. Pydantic Settings did not recognize Firebase configuration fields.
3. VerifiedUser component was placed outside the Dashboard function.
4. Postman rejected an authentication token containing an invalid newline character.

## Learning Outcomes

- Server-side authentication.
- Firebase ID token verification.
- JWT authentication concepts.
- FastAPI dependency injection.
- Bearer token authentication.
- Axios request interceptors.
- Secure credential management.
- Pydantic response schemas.
- Authentication exception handling.
- Protected REST API development.
- Frontend and backend authentication integration.

## Results

CareerPilot AI now supports backend verification of authenticated Firebase users. Protected API endpoints reject invalid authentication tokens and return verified identity information for valid requests.

## Current Limitations

- PostgreSQL user profile integration is pending.
- Role-based authorization is not yet implemented.
- Email verification workflow is not yet implemented.
- Expired and revoked token scenarios require additional testing.
- Final regression tests and production build verification must be recorded.

## Next Development Milestone

Day 5 – PostgreSQL User Profile Management, SQLAlchemy Models and Alembic Database Migrations.