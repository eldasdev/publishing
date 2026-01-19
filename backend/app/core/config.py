import os
from pydantic_settings import BaseSettings
from typing import List

class Settings(BaseSettings):
    # Database - Force SQLite in project root
    DATABASE_URL: str = f"sqlite:///{os.path.join(os.path.dirname(os.path.dirname(__file__)), 'publishing.db')}"

    # JWT
    SECRET_KEY: str = "your-secret-key-here-change-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30

    # CORS
    ALLOWED_ORIGINS: List[str] = ["http://localhost:3000", "http://localhost:5173"]

    # File uploads
    UPLOAD_DIRECTORY: str = "uploads"
    MAX_UPLOAD_SIZE: int = 50 * 1024 * 1024  # 50MB

    # Search
    SEARCH_INDEX_NAME: str = "publications"

    class Config:
        # Disable .env file to force SQLite
        env_file = None

settings = Settings()