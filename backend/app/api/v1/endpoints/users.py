from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.core.dependencies import get_current_active_user, require_roles
from app.models.user import User
from app.schemas.user import (
    UserResponse,
    UserProfileResponse,
    UserUpdate,
    UserStatusUpdate,
)
from app.services import user_service

router = APIRouter()


@router.get("/me", response_model=UserProfileResponse)
def get_my_profile(current_user: User = Depends(get_current_active_user)):

    return current_user


@router.patch("/me", response_model=UserProfileResponse)
def update_my_profile(
    update_data: UserUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):

    return user_service.update_user_profile(
        db, user=current_user, update_data=update_data
    )


@router.get("", response_model=list[UserResponse])
def get_users(
    skip: int = Query(default=0, ge=0),
    limit: int = Query(default=100, ge=1, le=100),
    role: str | None = Query(default=None),
    is_active: bool | None = Query(default=None),
    search: str | None = Query(default=None),
    db: Session = Depends(get_db),
    current_user: User = Depends(require_roles("admin")),
):

    return user_service.list_users(
        db, skip=skip, limit=limit, role=role, is_active=is_active, search=search
    )


@router.get("/{user_id}", response_model=UserProfileResponse)
def get_user(
    user_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_roles("admin")),
):

    return user_service.get_user_profile(db, user_id)


@router.patch("/{user_id}/status", response_model=UserResponse)
def update_user_status(
    user_id: int,
    status_data: UserStatusUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_roles("admin")),
):

    return user_service.update_user_status(
        db, user_id=user_id, is_active=status_data.is_active
    )
