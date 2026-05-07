from typing import List
from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from database import get_db
from models.user import User
from models.chat import Chat
from schemas.chat import ChatCreate, ChatResponse
from dependencies import get_current_user

router = APIRouter(prefix="/api/chats", tags=["Chats"])

@router.get("/", response_model=List[ChatResponse])
def get_all_chats(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get all chat messages (protected route)"""
    chats = db.query(Chat).order_by(Chat.date.asc()).all()
    return chats

@router.post("/", response_model=ChatResponse, status_code=status.HTTP_201_CREATED)
def send_message(
    chat_data: ChatCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Send a new chat message"""
    new_chat = Chat(
        user_id=current_user.id,
        fullname=current_user.fullname,
        message=chat_data.message
    )
    
    db.add(new_chat)
    db.commit()
    db.refresh(new_chat)
    
    return new_chat

@router.delete("/", status_code=status.HTTP_204_NO_CONTENT)
def clear_all_chats(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Clear all chat messages (admin only in real app)"""
    db.query(Chat).delete()
    db.commit()
    return None
