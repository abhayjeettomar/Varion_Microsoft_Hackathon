"""
database/db.py
--------------
Sets up the connection between the backend and PostgreSQL.

Think of this file as the "phone line" between your Python code and the database.
It reads the database URL from the .env file and creates a shared connection pool.

Key concepts:
  - engine       : the actual connection to PostgreSQL
  - SessionLocal : a factory that creates individual DB sessions (like opening a file)
  - Base         : the parent class all database models inherit from

DESIGN NOTE — Lazy Initialisation (added Milestone 3)
------------------------------------------------------
The engine is created on FIRST USE, not at import time.
This means you can import models and Pydantic schemas (e.g. in tests)
without needing PostgreSQL to be installed or running.
The database connection is only opened when a real HTTP request arrives.
"""

import os

from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker, Session

# Load variables from the .env file (e.g. DATABASE_URL)
load_dotenv()

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql://postgres:password@localhost:5432/soc_nids"
)

# ---------------------------------------------------------------------------
# Lazy engine / session factory
# _engine and _SessionLocal are None until get_engine() is first called.
# This prevents "No module named psycopg" errors when running tests that
# only need the Pydantic schemas, not the actual database.
# ---------------------------------------------------------------------------

_engine = None
_SessionLocal = None


def get_engine():
    """
    Return the SQLAlchemy engine, creating it on first call.
    Subsequent calls return the same engine (singleton pattern).
    Falls back gracefully to SQLite if PostgreSQL is unavailable.
    """
    global _engine
    if _engine is None:
        url = DATABASE_URL
        default_db_file = os.path.abspath(os.path.join(os.path.dirname(os.path.dirname(__file__)), "soc_nids.db"))
        if url.startswith("sqlite"):
            if "./soc_nids.db" in url:
                url = f"sqlite:///{default_db_file}"
            _engine = create_engine(
                url,
                connect_args={"check_same_thread": False},
                echo=False,
            )
        else:
            try:
                test_engine = create_engine(
                    url,
                    pool_pre_ping=True,
                    echo=False,
                )
                with test_engine.connect():
                    pass
                _engine = test_engine
            except Exception as err:
                print(f"[DB] PostgreSQL unavailable ({err}). Using local SQLite: sqlite:///{default_db_file}")
                _engine = create_engine(
                    f"sqlite:///{default_db_file}",
                    connect_args={"check_same_thread": False},
                    echo=False,
                )
    return _engine


def get_session_factory():
    """Return the session factory, creating it on first call."""
    global _SessionLocal
    if _SessionLocal is None:
        _SessionLocal = sessionmaker(
            autocommit=False,
            autoflush=False,
            bind=get_engine(),
        )
    return _SessionLocal


class Base(DeclarativeBase):
    """
    Base class for all database models.
    Every model (AlertModel, IncidentModel, etc.) inherits from this.
    """
    pass


def get_db():
    """
    Dependency function for FastAPI endpoints.

    Usage in a route:
        @app.get("/example")
        def my_route(db: Session = Depends(get_db)):
            ...

    This ensures the database session is always properly closed after each request.
    """
    SessionLocal = get_session_factory()
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def init_db():
    """
    Creates all database tables if they don't exist yet.
    Called once when the application starts up.
    """
    # Import all models so SQLAlchemy knows about them before creating tables
    from models.alert import AlertModel        # noqa: F401
    from models.incident import IncidentModel, IncidentCommentModel, AuditEventModel  # noqa: F401
    Base.metadata.create_all(bind=get_engine())
    print("[DB] Tables created (or already exist).")
