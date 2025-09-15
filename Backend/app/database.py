from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# ✅ Your Postgres connection URL (Neon with SSL)
SQLALCHEMY_DATABASE_URL = (
    "postgresql://neondb_owner:npg_2X5jILZsKgyv@ep-delicate-bar-a8rl5ybl-pooler.eastus2.azure.neon.tech/neondb?sslmode=require"
)

# ✅ Engine (connects SQLAlchemy to Postgres)
engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    pool_pre_ping=True,  # helps keep connections alive
)

# ✅ Session factory (for DB session handling)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# ✅ Base class for models
Base = declarative_base()
