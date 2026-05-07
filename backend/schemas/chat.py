from pydantic import BaseModel, field_validator
from datetime import datetime
from typing import Optional

class ChatBase(BaseModel):
    message: str

class ChatCreate(ChatBase):
    @field_validator('message')
    @classmethod
    def message_not_empty(cls, v):
        if not v or not v.strip():
            raise ValueError('Message cannot be empty')
        return v.strip()

class ChatResponse(ChatBase):
    id: int
    user_id: int
    fullname: str
    date: datetime
    
    class Config:
        from_attributes = True
