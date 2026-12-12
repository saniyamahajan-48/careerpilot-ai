---

## Firebase Authentication Service – Day 3

### Service Location

frontend/src/services/authService.ts

### Authentication Functions

| Function | Parameters | Description |
|---|---|---|
| registerUser | fullName, email, password | Creates a Firebase user and updates the display name |
| loginUser | email, password | Authenticates an existing user |
| logoutUser | None | Terminates the current authentication session |
| resetPassword | email | Requests a password reset email |
| getUserToken | None | Retrieves the current user's Firebase ID token |

### Firebase SDK Functions

| Firebase Function | Purpose |
|---|---|
| createUserWithEmailAndPassword | Create a new account |
| signInWithEmailAndPassword | Authenticate a user |
| signOut | Log out the current user |
| sendPasswordResetEmail | Request a password reset email |
| updateProfile | Update user display name |
| onAuthStateChanged | Observe authentication state |
| getIdToken | Retrieve a Firebase ID token |

### Authentication Error Handling

| Error Code | Description |
|---|---|
| auth/email-already-in-use | Email is already registered |
| auth/invalid-email | Invalid email address |
| auth/weak-password | Password does not meet requirements |
| auth/invalid-credential | Incorrect or invalid credentials |
| auth/too-many-requests | Excessive authentication requests |
| auth/network-request-failed | Network connection failure |

### Backend API Status

No new FastAPI authentication endpoints were introduced on Day 3.

The authentication functions documented above are frontend Firebase SDK operations, not custom FastAPI REST endpoints.

Backend token verification and protected API endpoints are scheduled for Day 4.
---

## Day 4 – Authentication API

### Get Authenticated User

**Method:** GET

**Endpoint:** /api/v1/auth/me

**Access:** Protected

**Authentication:** Firebase Bearer ID Token

**Description:** Returns the verified identity of the currently authenticated Firebase user.

### Request Headers

| Header | Value |
|---|---|
| Authorization | Bearer FIREBASE_ID_TOKEN |
| Content-Type | application/json |

### Successful Response

**Status Code:** 200 OK

```json
{
  "uid": "example-firebase-uid",
  "email": "user@example.com",
  "name": "Test User",
  "email_verified": false
}
```

### Missing Token Response

**Status Code:** 401 Unauthorized

```json
{
  "detail": "Authentication token is required."
}
```

### Invalid Token Response

**Status Code:** 401 Unauthorized

```json
{
  "detail": "Invalid authentication token."
}
```

### Expired Token Response

**Status Code:** 401 Unauthorized

```json
{
  "detail": "Authentication token has expired."
}
```

### Revoked Token Response

**Status Code:** 401 Unauthorized

```json
{
  "detail": "Authentication token has been revoked."
}
```

### Authentication Service Failure

**Status Code:** 503 Service Unavailable

```json
{
  "detail": "Authentication service is temporarily unavailable."
}
```

### Backend Authentication Functions

| Function | Description |
|---|---|
| initialize_firebase() | Initializes or retrieves Firebase Admin application |
| verify_firebase_token() | Validates Firebase ID tokens |
| get_current_user() | Extracts and verifies authentication credentials |
| get_authenticated_user() | Returns authenticated user information |

### Frontend API Function

getAuthenticatedUser()

Retrieves authenticated user information from the protected FastAPI endpoint.

The Axios request interceptor automatically attaches the current Firebase ID token.

### Postman Testing

The Authentication folder contains requests for:

- Missing authentication token.
- Invalid authentication token.
- Valid authentication token.

Real Firebase ID tokens must never be stored in exported Postman collections.

### Testing Status

Invalid and genuine token verification have been successfully tested. Additional authentication error scenarios require further verification.