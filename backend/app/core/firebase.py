
import firebase_admin
from firebase_admin import credentials

from app.core.config import settings


def initialize_firebase() -> firebase_admin.App:
    """
    Initialize Firebase Admin SDK using secure
    service account credentials.
    """

    try:
        return firebase_admin.get_app()

    except ValueError:

        credentials_path = settings.FIREBASE_CREDENTIALS_PATH

        if not credentials_path.is_file():
            raise FileNotFoundError(
                "Firebase service account credentials file not found."
            )

        credential = credentials.Certificate(
            str(credentials_path)
        )

        if credential.project_id != settings.FIREBASE_PROJECT_ID:
            raise ValueError(
                "Firebase credentials do not match the configured project."
            )

        firebase_app = firebase_admin.initialize_app(
            credential,
            {
                "projectId": settings.FIREBASE_PROJECT_ID
            }
        )

        return firebase_app
