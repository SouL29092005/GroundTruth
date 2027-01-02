from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.user import User
from app.schemas.user import UserUpdate
from app.repositories import user_repository


def get_user_profile(db: Session, user_id: int) -> User:

    user = user_repository.get_by_id(db, user_id)

    if user is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found."
        )

    return user


def update_user_profile(
    db: Session,
    user: User,
    update_data: UserUpdate
) -> User:
    
    data = update_data.model_dump(exclude_unset=True)

    if not data:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No profile information provided for update."
        )

    try:
        user = user_repository.update(db, user, data)

        db.commit()
        db.refresh(user)

        return user

    except Exception:
        db.rollback()
        raise


def list_users(
    db: Session,
    skip: int = 0,
    limit: int = 100,
    role: str | None = None,
    is_active: bool | None = None,
    search: str | None = None
) -> list[User]:
    
    if skip < 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Skip cannot be negative."
        )

    if limit < 1 or limit > 100:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Limit must be between 1 and 100."
        )

    if role is not None and role not in {"citizen", "admin", "worker"}:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid user role."
        )

    return user_repository.get_all(
        db,
        skip=skip,
        limit=limit,
        role=role,
        is_active=is_active,
        search=search
    )


def deactivate_user(db: Session, user_id: int) -> User:

    user = user_repository.get_by_id(db, user_id)

    if user is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found."
        )

    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User account is already deactivated."
        )

    try:
        user = user_repository.delete(db, user)

        db.commit()
        db.refresh(user)

        return user

    except Exception:
        db.rollback()
        raise


def update_user_status(
    db: Session,
    user_id: int,
    is_active: bool
) -> User:

    user = user_repository.get_by_id(db, user_id)

    if user is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found."
        )

    if user.is_active == is_active:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User already has the requested account status."
        )

    try:
        user_repository.update(
            db,
            user,
            {"is_active": is_active}
        )

        db.commit()
        db.refresh(user)

        return user

    except Exception:
        db.rollback()
        raise