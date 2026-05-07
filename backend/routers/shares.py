from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from database import get_db
from models.user import User
from models.upload import Upload
from models.document_share import DocumentShare
from schemas.document_share import DocumentShareCreate, DocumentShareResponse, SharedDocumentResponse
from dependencies import get_current_user

router = APIRouter(prefix="/api/shares", tags=["Document Shares"])

@router.post("/", response_model=DocumentShareResponse, status_code=status.HTTP_201_CREATED)
def share_document(
    share_data: DocumentShareCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Share a document with another user"""
    # Check if upload exists and belongs to current user
    upload = db.query(Upload).filter(Upload.id == share_data.upload_id).first()
    if not upload:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Document not found"
        )
    
    if upload.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You can only share your own documents"
        )
    
    # Check if user to share with exists
    shared_with_user = db.query(User).filter(User.id == share_data.shared_with_id).first()
    if not shared_with_user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    # Cannot share with yourself
    if share_data.shared_with_id == current_user.id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cannot share document with yourself"
        )
    
    # Check if already shared
    existing_share = db.query(DocumentShare).filter(
        DocumentShare.upload_id == share_data.upload_id,
        DocumentShare.shared_with_id == share_data.shared_with_id
    ).first()
    
    if existing_share:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Document already shared with this user"
        )
    
    # Create share record
    new_share = DocumentShare(
        upload_id=share_data.upload_id,
        owner_id=current_user.id,
        shared_with_id=share_data.shared_with_id
    )
    
    db.add(new_share)
    db.commit()
    db.refresh(new_share)
    
    return new_share

@router.get("/received", response_model=List[SharedDocumentResponse])
def get_shared_with_me(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get all documents shared with the current user"""
    # Query shares where current user is the recipient
    shares = db.query(DocumentShare).filter(
        DocumentShare.shared_with_id == current_user.id
    ).all()
    
    result = []
    for share in shares:
        # Get upload and owner details
        upload = db.query(Upload).filter(Upload.id == share.upload_id).first()
        owner = db.query(User).filter(User.id == share.owner_id).first()
        
        if upload and owner:
            result.append(SharedDocumentResponse(
                id=share.id,
                upload_id=upload.id,
                filename=upload.filename,
                original_name=upload.original_name,
                file_type=upload.file_type,
                file_size=upload.file_size,
                description=upload.description,
                shared_by=owner.fullname,
                shared_at=share.shared_at
            ))
    
    return result

@router.get("/sent", response_model=List[dict])
def get_my_shares(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get all documents I have shared with others"""
    shares = db.query(DocumentShare).filter(
        DocumentShare.owner_id == current_user.id
    ).all()
    
    result = []
    for share in shares:
        upload = db.query(Upload).filter(Upload.id == share.upload_id).first()
        shared_with = db.query(User).filter(User.id == share.shared_with_id).first()
        
        if upload and shared_with:
            result.append({
                "id": share.id,
                "upload_id": upload.id,
                "original_name": upload.original_name,
                "shared_with": shared_with.fullname,
                "shared_with_id": shared_with.id,
                "shared_at": share.shared_at
            })
    
    return result

@router.delete("/{share_id}", status_code=status.HTTP_204_NO_CONTENT)
def unshare_document(
    share_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Remove a document share (only owner can unshare)"""
    share = db.query(DocumentShare).filter(DocumentShare.id == share_id).first()
    
    if not share:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Share not found"
        )
    
    if share.owner_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only the owner can remove this share"
        )
    
    db.delete(share)
    db.commit()
    return None
