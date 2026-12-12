from fastapi import Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
import logging
from typing import Any

from fastapi import HTTPException, status
from firebase_admin import auth
from firebase_admin import exceptions as firebase_exceptions

from app.core.firebase import initialize_firebase


logger = logging.getLogger(__name__)


def verify_firebase_token(id_token: str) -> dict[str, Any]:
    """
    Verify a Firebase ID token and return
    the authenticated user's decoded claims.
    """

    firebase_app = initialize_firebase()

    try:
        decoded_token = auth.verify_id_token(
            id_token,
            app=firebase_app,
            check_revoked=True
        )

        return decoded_token

    except auth.ExpiredIdTokenError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication token has expired.",
            headers={"WWW-Authenticate": "Bearer"}
        )

    except auth.RevokedIdTokenError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication token has been revoked.",
            headers={"WWW-Authenticate": "Bearer"}
        )

    except auth.UserDisabledError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User account is disabled.",
            headers={"WWW-Authenticate": "Bearer"}
        )

    except (auth.InvalidIdTokenError, ValueError):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication token.",
            headers={"WWW-Authenticate": "Bearer"}
        )

    except firebase_exceptions.FirebaseError as exc:
        logger.error(
            "Firebase verification failed: %s",
            type(exc).__name__
        )

        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Authentication service is temporarily unavailable."
        )

# Bearer authentication configuration
bearer_scheme = HTTPBearer(
    auto_error=False,
    scheme_name="Firebase Authentication",
    description="Enter your Firebase ID token."
)


def get_current_user(
    credentials: HTTPAuthorizationCredentials | None = Depends(
        bearer_scheme
    )
) -> dict[str, Any]:
    """
    Extract the Firebase ID token from the Authorization
    header and return the verified user's identity.
    """

    if credentials is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication token is required.",
            headers={"WWW-Authenticate": "Bearer"}
        )

    if credentials.scheme.lower() != "bearer":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication scheme.",
            headers={"WWW-Authenticate": "Bearer"}
        )

    return verify_firebase_token(credentials.credentials)
