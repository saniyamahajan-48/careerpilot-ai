
from typing import Any

from fastapi import APIRouter, Depends

from app.core.security import get_current_user
from app.schemas.auth import AuthenticatedUserResponse


router = APIRouter(
    prefix="/api/v1/auth",
    tags=["Authentication"]
)


@router.get(
    "/me",
    response_model=AuthenticatedUserResponse
)
def get_authenticated_user(
    current_user: dict[str, Any] = Depends(get_current_user)
) -> AuthenticatedUserResponse:
    """
    Return the identity of the currently authenticated user.
    """

    return AuthenticatedUserResponse(
        uid=current_user["uid"],
        email=current_user.get("email"),
        name=current_user.get("name"),
        email_verified=current_user.get(
            "email_verified", False
        )
    )
