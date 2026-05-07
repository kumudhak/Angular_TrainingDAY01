from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class DocumentShareCreate(BaseModel):
    """Request to share a document with a user"""
    upload_id: int
    shared_with_id: int

class DocumentShareResponse(BaseModel):
    """Response for document share"""
    id: int
    upload_id: int
    owner_id: int
    shared_with_id: int
    shared_at: datetime
    
    class Config:
        from_attributes = True

class SharedDocumentResponse(BaseModel):
    """Response for shared document with full details"""
    id: int
    upload_id: int
    filename: str
    original_name: str
    file_type: Optional[str] = None
    file_size: Optional[int] = None
    description: Optional[str] = None
    shared_by: str  # Name of user who shared
    shared_at: datetime
    
    class Config:
        from_attributes = True
