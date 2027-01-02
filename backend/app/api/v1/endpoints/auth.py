from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.core.dependencies import get_current_active_user
from app.models.user import User
from app.schemas.user import (
    UserCreate,
    UserResponse,
    UserLogin,
    PasswordChange,
    TokenResponse,
)
from app.services import auth_service

router = APIRouter()


@router.post("/register", response_model=UserResponse, status_code=201)
def register(user_data: UserCreate, db: Session = Depends(get_db)):
    return auth_service.register_user(db, user_data)


@router.post("/login", response_model=TokenResponse)
def login(login_data: UserLogin, db: Session = Depends(get_db)):
    return auth_service.login_user(
        db, email=str(login_data.email), password=login_data.password
    )


@router.get("/me", response_model=UserResponse)
def get_my_account(current_user: User = Depends(get_current_active_user)):
    return current_user


@router.post("/change-password", status_code=200)
def change_my_password(
    password_data: PasswordChange,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    auth_service.change_password(
        db,
        user=current_user,
        current_password=password_data.current_password,
        new_password=password_data.new_password,
    )

    return {"message": "Password changed successfully."}
