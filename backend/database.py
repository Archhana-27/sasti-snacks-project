from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from urllib.parse import quote_plus

DB_PASSWORD = "Mysql@1234"

DATABASE_URL = f"mysql+pymysql://root:{quote_plus(DB_PASSWORD)}@localhost:3306/sasti_snacks"

engine = create_engine(DATABASE_URL)

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

Base = declarative_base()