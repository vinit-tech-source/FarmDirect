import os
import re
from urllib.parse import quote
from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker
from sqlalchemy.ext.declarative import declarative_base
from dotenv import load_dotenv

# Load environment variables from .env
load_dotenv()

# Absolute path to local SQLite database in backend directory
LOCAL_DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "farmdirect.db")
SQLITE_FALLBACK_URL = f"sqlite:///{LOCAL_DB_PATH}"


def _normalize_db_url(raw_url: str) -> str:
    """Normalize postgres:// scheme, encode unsafe password chars, and enforce SSL for Supabase."""
    url = (raw_url or "").strip()
    if not url:
        return SQLITE_FALLBACK_URL
    if url.startswith("postgres://"):
        url = "postgresql://" + url[len("postgres://"):]
    if url.startswith("sqlite"):
        return url

    if "://" in url and "@" in url:
        scheme, rest = url.split("://", 1)
        userinfo, host_part = rest.rsplit("@", 1)
        if ":" in userinfo:
            user, password = userinfo.split(":", 1)
            # Encode bare '%' (not already %XX) and reserved URI characters in password
            password = re.sub(r"%(?![0-9A-Fa-f]{2})", "%25", password)
            password = quote(password, safe="%-._~!$'*+,;=")
            userinfo = f"{user}:{password}"
        url = f"{scheme}://{userinfo}@{host_part}"

    if ".supabase." in url and "sslmode=" not in url:
        sep = "&" if "?" in url else "?"
        url = f"{url}{sep}sslmode=require"
    return url


def _mask_db_target(url: str) -> str:
    if url.startswith("sqlite"):
        return os.path.basename(LOCAL_DB_PATH)
    if "@" in url:
        return url.rsplit("@", 1)[1].split("?")[0]
    return "remote"


# Use DATABASE_URL from .env when present; otherwise use local SQLite
RAW_DATABASE_URL = os.getenv("DATABASE_URL", "").strip()
SQLALCHEMY_DATABASE_URL = _normalize_db_url(RAW_DATABASE_URL) if RAW_DATABASE_URL else SQLITE_FALLBACK_URL

DB_STATUS = {
    "mode": "sqlite",
    "target": _mask_db_target(SQLALCHEMY_DATABASE_URL),
    "remote_configured": bool(RAW_DATABASE_URL and not SQLALCHEMY_DATABASE_URL.startswith("sqlite")),
    "remote_error": None,
}

# Connect to database (PostgreSQL for Supabase or SQLite for local fallback)
if SQLALCHEMY_DATABASE_URL.startswith("sqlite"):
    engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
else:
    try:
        engine = create_engine(
            SQLALCHEMY_DATABASE_URL,
            pool_pre_ping=True,
            connect_args={"connect_timeout": 5},
        )
        with engine.connect() as conn:
            conn.execute(text("SELECT 1"))
        DB_STATUS["mode"] = "supabase_postgresql" if ".supabase." in SQLALCHEMY_DATABASE_URL else "postgresql"
        print(f"[Database] Connected to {DB_STATUS['mode']} ({DB_STATUS['target']})")
    except Exception as e:
        err_summary = str(e).splitlines()[0] if str(e) else type(e).__name__
        DB_STATUS["mode"] = "sqlite_fallback"
        DB_STATUS["target"] = os.path.basename(LOCAL_DB_PATH)
        DB_STATUS["remote_error"] = f"{type(e).__name__}: {err_summary}"
        print(f"[Database] Remote database connection failed ({DB_STATUS['remote_error']}). Falling back to local SQLite at {LOCAL_DB_PATH}")
        SQLALCHEMY_DATABASE_URL = SQLITE_FALLBACK_URL
        engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
