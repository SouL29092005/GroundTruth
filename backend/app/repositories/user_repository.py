
from typing import Any

from sqlalchemy import select, or_
from sqlalchemy.orm import Session

from app.models.user import User


def get_by_id(db: Session, user_id: int) -> User | None:
    return db.get(User, user_id)


def get_by_email(db: Session, email: str) -> User | None:
    statement = select(User).where(User.email == email)
    return db.scalar(statement)


def create(db: Session, user_data: dict[str, Any]) -> User:
    user = User(**user_data)

    db.add(user)
    db.flush()

    return user


def update(
    db: Session,
    user: User,
    update_data: dict[str, Any]
) -> User:

    for key, value in update_data.items():
        setattr(user, key, value)

    db.flush()

    return user


def delete(db: Session, user: User) -> User:
    user.is_active = False

    db.flush()

    return user


def get_all(
    db: Session,
    skip: int = 0,
    limit: int = 100,
    role: str | None = None,
    is_active: bool | None = None,
    search: str | None = None
) -> list[User]:

    statement = select(User)

    if role is not None:
        statement = statement.where(User.role == role)

    if is_active is not None:
        statement = statement.where(User.is_active == is_active)

    if search:
        search_term = f"%{search.strip()}%"

        statement = statement.where(
            or_(
                User.name.ilike(search_term),
                User.email.ilike(search_term)
            )
        )

    statement = (
        statement
        .order_by(User.id)
        .offset(skip)
        .limit(limit)
    )

    return list(db.scalars(statement).all())