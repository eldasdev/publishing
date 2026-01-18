from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ..database.session import get_db
from ..models.publication import Publication
from ..models.user import User
from ..schemas.publication import PublicationInDB
from ..schemas.user import UserInDB
from ..auth.dependencies import require_admin

router = APIRouter()

@router.get("/publications/unpublished", response_model=List[PublicationInDB])
async def get_unpublished_publications(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin),
    skip: int = 0,
    limit: int = 50
):
    publications = db.query(Publication).filter(
        Publication.is_published == False
    ).offset(skip).limit(limit).all()
    return publications

@router.post("/publications/{publication_id}/publish")
async def publish_publication(
    publication_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    publication = db.query(Publication).filter(Publication.id == publication_id).first()
    if not publication:
        raise HTTPException(status_code=404, detail="Publication not found")

    publication.is_published = True
    db.commit()
    return {"message": "Publication published successfully"}

@router.get("/users", response_model=List[UserInDB])
async def get_users(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin),
    skip: int = 0,
    limit: int = 100
):
    users = db.query(User).offset(skip).limit(limit).all()
    return users