
from sqlalchemy.orm import DeclarativeBase


# Base class for all SQLAlchemy database models
class Base(DeclarativeBase):
    pass


# Import all models so SQLAlchemy and Alembic can discover them
from app.models.user import User

