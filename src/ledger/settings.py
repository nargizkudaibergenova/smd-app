"""The settings of ledger, read from environment variables."""

import os

# SQLite by default, PostgreSQL in Docker Compose.
DATABASE_URL = os.environ.get("DATABASE_URL", "sqlite:///ledger.db")

# Origins of web pages allowed to call the API.
CORS_ORIGINS = os.environ.get(
    "CORS_ORIGINS",
    "http://localhost:5500,http://127.0.0.1:5500",
).split(",")
