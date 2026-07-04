import os

class Config:
    """
    Base configuration for the Smart Factory AI Flask app.

    The demo runs entirely on in-memory sample data (see sample_data.py) so
    it works out of the box with zero setup. To connect a real MySQL
    database, set USE_DATABASE=True and fill in the connection details
    below (or via environment variables) — the schema is provided in
    database/schema.sql and the SQLAlchemy models in models.py.
    """
    SECRET_KEY = os.environ.get("SECRET_KEY", "smart-factory-ai-dev-secret-change-in-production")
    SESSION_COOKIE_HTTPONLY = True
    SESSION_COOKIE_SAMESITE = "Lax"

    # ---- MySQL (optional — disabled by default for the demo) ----
    USE_DATABASE = os.environ.get("USE_DATABASE", "false").lower() == "true"

    MYSQL_USER = os.environ.get("MYSQL_USER", "root")
    MYSQL_PASSWORD = os.environ.get("MYSQL_PASSWORD", "password")
    MYSQL_HOST = os.environ.get("MYSQL_HOST", "localhost")
    MYSQL_PORT = os.environ.get("MYSQL_PORT", "3306")
    MYSQL_DB = os.environ.get("MYSQL_DB", "smart_factory_ai")

    SQLALCHEMY_DATABASE_URI = (
        f"mysql+pymysql://{MYSQL_USER}:{MYSQL_PASSWORD}@{MYSQL_HOST}:{MYSQL_PORT}/{MYSQL_DB}"
    )
    SQLALCHEMY_TRACK_MODIFICATIONS = False
