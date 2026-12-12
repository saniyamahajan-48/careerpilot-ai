---

## Day 3 – TypeScript Default Export Error

### Issue

The frontend production build failed while importing the ProtectedRoute component.

### Error Message

TS1192: Module './components/ProtectedRoute' has no default export.

### Affected Files

- frontend/src/App.tsx
- frontend/src/components/ProtectedRoute.tsx

### Cause

App.tsx expected a default export from ProtectedRoute.tsx, but TypeScript could not find a matching default export.

### Solution

Added the following export statement to ProtectedRoute.tsx:

```tsx
export default ProtectedRoute;
```

Verified that App.tsx used the corresponding default import:

```tsx
import ProtectedRoute from "./components/ProtectedRoute";
```

### Verification Commands

```powershell
npm run lint
npm run build
```

### Result

The application was subsequently able to run, and registration, login and dashboard access were tested successfully.

### Learning Outcome

TypeScript imports must match their corresponding export declarations. Default exports are imported without curly braces, while named exports are imported using curly braces.

**Status:** Resolved for the tested application workflow.
---

# Day 4 – Issues and Solutions

## Issue 1: Firebase Credentials File Not Found

### Problem

PowerShell returned False when checking the expected Firebase service account credentials path.

### Cause

The credentials file was not available at the expected location or filename.

### Solution

Placed the downloaded service account JSON file inside a private directory outside the GitHub repository and renamed it to firebase-admin-key.json.

### Result

The Test-Path command returned True.

### Learning Outcome

Correct file paths and secure credential storage are essential for backend configuration.

**Status:** Resolved.

---

## Issue 2: Pydantic Settings AttributeError

### Error Message

AttributeError: 'Settings' object has no attribute 'FIREBASE_PROJECT_ID'

### Cause

The imported Settings class did not contain the required Firebase configuration fields.

### Solution

Updated config.py to include:

```python
FIREBASE_PROJECT_ID: str
FIREBASE_CREDENTIALS_PATH: Path
```

Verified the imported configuration module and its model fields.

### Result

Firebase project configuration loaded successfully and the credentials file existence check returned True.

### Learning Outcome

Environment variables must have corresponding fields in the Pydantic Settings class.

**Status:** Resolved.

---

## Issue 3: VerifiedUser Component Not Displayed

### Problem

The dashboard loaded successfully, but the backend authentication verification section was missing.

### Cause

The VerifiedUser JSX expression was placed outside the Dashboard function instead of inside its returned JSX.

### Solution

Moved the component inside the Dashboard return statement, between the welcome section and career modules.

```tsx
<section className="mt-8">
  <VerifiedUser />
</section>
```

### Result

The backend authentication verification section displayed successfully.

### Learning Outcome

React components must be included in the rendered component tree to appear in the user interface.

**Status:** Resolved.

---

## Issue 4: Invalid Authorization Header in Postman

### Error Message

Error: Invalid character in header content ["Authorization"]

### Cause

The pasted Firebase ID token contained an extra newline character.

### Solution

Copied a fresh Firebase ID token, removed extra whitespace and pasted only the token value into the Bearer Token field.

### Result

The authenticated API request executed successfully.

### Learning Outcome

HTTP authentication headers require correctly formatted credential values. Postman automatically adds the Bearer authentication prefix.

**Status:** Resolved.