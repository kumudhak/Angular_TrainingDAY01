from sqlalchemy import Column, Integer, DateTime, ForeignKey
from sqlalchemy.sql import func
from database import Base

class DocumentShare(Base):
    """Model for tracking document shares between users"""
    __tablename__ = "document_shares"
    
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    upload_id = Column(Integer, ForeignKey("uploads.id"), nullable=False)
    owner_id = Column(Integer, ForeignKey("users.id"), nullable=False)  # Who shared
    shared_with_id = Column(Integer, ForeignKey("users.id"), nullable=False)  # Who received
    shared_at = Column(DateTime(timezone=True), server_default=func.now())
