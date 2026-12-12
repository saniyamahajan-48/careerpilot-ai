---

## Authentication Architecture – Day 3

CareerPilot AI uses Firebase Authentication to manage user identity and authentication sessions.

### Authentication Components

| Component | Responsibility |
|---|---|
| firebase.ts | Firebase SDK initialization |
| authService.ts | Authentication operations |
| AuthContext.ts | Authentication context definition |
| AuthProvider.tsx | Authentication state management |
| useAuth.ts | Access authentication state |
| ProtectedRoute.tsx | Client-side route protection |
| Register.tsx | User registration |
| Login.tsx | User login |
| ForgotPassword.tsx | Password reset requests |
| Dashboard.tsx | Authenticated user interface |
| Landing.tsx | Public landing page |
| App.tsx | Application route configuration |

### Application Routes

| Route | Page | Access |
|---|---|---|
| / | Landing Page | Public |
| /register | Registration | Public |
| /login | Login | Public |
| /forgot-password | Password Reset | Public |
| /dashboard | User Dashboard | Protected |

### Authentication Workflow

1. The user submits registration or login credentials.
2. The authentication service communicates with Firebase Authentication.
3. Firebase authenticates the user.
4. AuthProvider observes the authentication state.
5. AuthContext makes the authenticated user available throughout the application.
6. ProtectedRoute checks whether the user is authenticated.
7. Authenticated users can access the dashboard.
8. Unauthenticated users are redirected to the login page.

### Security Measures

- Password management is handled by Firebase Authentication.
- Environment-specific configuration is maintained in environment files.
- Local .env files are excluded from Git.
- Protected routes restrict unauthenticated dashboard access.
- Authentication errors are handled through user-friendly messages.
- Password reset requests use generic success messages.

### Future Security Integration

Firebase ID tokens will be verified by the FastAPI backend using Firebase Admin SDK. Frontend route protection alone does not provide backend API security.

### Authentication Architecture Diagram

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Login or Registration]
    C --> D[Authentication Service]
    D --> E[Firebase Authentication]
    E --> F[AuthProvider]
    F --> G[AuthContext]
    G --> H[Protected Route]
    H --> I{Authenticated?}
    I -->|Yes| J[User Dashboard]
    I -->|No| K[Login Page]
    J --> L[Logout]
    L --> D
```
---

## Day 4 – Backend Authentication Architecture

CareerPilot AI implements server-side authentication using Firebase Admin SDK and FastAPI.

The frontend authenticates users through Firebase Authentication. Firebase ID tokens are automatically attached to backend API requests using an Axios interceptor.

FastAPI verifies the token before granting access to protected resources.

### Backend Authentication Components

| Component | Responsibility |
|---|---|
| config.py | Centralized application and Firebase configuration |
| firebase.py | Firebase Admin initialization |
| security.py | Token verification and authentication dependency |
| api/auth.py | Protected authentication endpoints |
| schemas/auth.py | Authentication response validation |
| main.py | FastAPI application and router registration |

### Frontend Authentication Components

| Component | Responsibility |
|---|---|
| firebase.ts | Firebase Client SDK configuration |
| AuthProvider.tsx | Authentication state management |
| authService.ts | Firebase authentication operations |
| api.ts | API communication and token interceptor |
| ProtectedRoute.tsx | Client-side route protection |
| VerifiedUser.tsx | Backend identity verification interface |
| Dashboard.tsx | Authenticated user dashboard |

### Authentication Workflow

1. The user logs in through Firebase Authentication.
2. Firebase issues an ID token.
3. The React frontend requests a protected API resource.
4. The Axios interceptor retrieves the Firebase ID token.
5. The token is attached to the Authorization header.
6. FastAPI extracts the Bearer token.
7. Firebase Admin SDK verifies the token.
8. The backend returns authenticated user information.
9. The dashboard displays the backend verification result.

### Security Measures

- Server-side Firebase ID token verification.
- Token signature and expiration validation.
- Firebase project identity validation.
- Token revocation checking.
- Disabled account detection.
- Reusable authentication dependency.
- Secure private credential storage outside the repository.
- Environment variable configuration.
- Authentication exception handling.
- Limited API response fields.
- Exclusion of sensitive files from Git.

### Future Integration

The verified Firebase UID will be used to associate authenticated users with PostgreSQL user profiles during Day 5 development.

### Backend Authentication Architecture

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Firebase Authentication]
    C -->|ID Token| B
    B --> D[Axios Interceptor]
    D -->|Bearer Token| E[FastAPI Backend]
    E --> F[Authentication Dependency]
    F --> G[Firebase Admin SDK]
    G --> H{Valid Token?}
    H -->|Yes| I[Authenticated User Response]
    H -->|No| J[401 Unauthorized]
    I --> K[Verified Dashboard]
```
