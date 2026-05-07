from pydantic import BaseModel, field_validator
from datetime import datetime
from typing import Optional

class UploadBase(BaseModel):
    description: Optional[str] = None

class UploadCreate(UploadBase):
    pass

class UploadUpdate(BaseModel):
    original_name: Optional[str] = None
    description: Optional[str] = None
    
    @field_validator('original_name')
    @classmethod
    def name_not_empty(cls, v):
        if v is not None and not v.strip():
            raise ValueError('File name cannot be empty')
        return v.strip() if v else v

class UploadResponse(UploadBase):
    id: int
    user_id: int
    filename: str
    original_name: str
    file_type: Optional[str] = None
    file_size: Optional[int] = None
    created_at: Optional[datetime] = None
    
    class Config:
        from_attributes = True
