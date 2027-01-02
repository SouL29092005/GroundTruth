
from datetime import timedelta

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.user import User
from app.schemas.user import UserCreate
from app.repositories import user_repository
from app.core.security import (
    hash_password,
    verify_password,
    create_access_token
)
from app.core.config import settings


def register_user(db: Session, user_data: UserCreate) -> User:
    existing_user = user_repository.get_by_email(
        db,
        user_data.email
    )

    if existing_user is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Email is already registered."
        )

    new_user_data = {
        "name": user_data.name,
        "email": str(user_data.email),
        "phone": user_data.phone,
        "hashed_password": hash_password(user_data.password),
        "role": "citizen"
    }

    try:
        user = user_repository.create(db, new_user_data)

        db.commit()
        db.refresh(user)

        return user

    except Exception:
        db.rollback()
        raise


def login_user(
    db: Session,
    email: str,
    password: str
) -> dict[str, str]:

    user = user_repository.get_by_email(db, email)

    if user is None or not verify_password(
        password,
        user.hashed_password
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password.",
            headers={"WWW-Authenticate": "Bearer"}
        )

    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="This account has been deactivated."
        )

    access_token = create_access_token(
        data={
            "sub": str(user.id),
            "role": user.role
        }
    )

    return {
        "access_token": access_token,
        "token_type": "bearer"
    }


def get_authenticated_user(
    db: Session,
    user_id: int
) -> User:

    user = user_repository.get_by_id(db, user_id)

    if user is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found."
        )

    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="This account has been deactivated."
        )

    return user


def change_password(
    db: Session,
    user: User,
    current_password: str,
    new_password: str
) -> User:

    if not verify_password(
        current_password,
        user.hashed_password
    ):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Current password is incorrect."
        )

    if verify_password(new_password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="New password must be different from current password."
        )

    new_hashed_password = hash_password(new_password)

    try:
        user_repository.update(
            db,
            user,
            {"hashed_password": new_hashed_password}
        )

        db.commit()
        db.refresh(user)

        return user

    except Exception:
        db.rollback()
        raise
