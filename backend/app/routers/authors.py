from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ..database.session import get_db
from ..models.author import Author
from ..schemas.author import AuthorCreate, AuthorUpdate, AuthorInDB
from ..auth.dependencies import require_editor

router = APIRouter()

@router.get("/", response_model=List[AuthorInDB])
async def get_authors(
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = 100
):
    authors = db.query(Author).offset(skip).limit(limit).all()
    return authors

@router.get("/{author_id}", response_model=AuthorInDB)
async def get_author(author_id: int, db: Session = Depends(get_db)):
    author = db.query(Author).filter(Author.id == author_id).first()
    if not author:
        raise HTTPException(status_code=404, detail="Author not found")
    return author

@router.post("/", response_model=AuthorInDB, dependencies=[Depends(require_editor)])
async def create_author(author: AuthorCreate, db: Session = Depends(get_db)):
    db_author = Author(**author.model_dump())
    db.add(db_author)
    db.commit()
    db.refresh(db_author)
    return db_author

@router.put("/{author_id}", response_model=AuthorInDB, dependencies=[Depends(require_editor)])
async def update_author(
    author_id: int,
    author_update: AuthorUpdate,
    db: Session = Depends(get_db)
):
    author = db.query(Author).filter(Author.id == author_id).first()
    if not author:
        raise HTTPException(status_code=404, detail="Author not found")

    update_data = author_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(author, field, value)

    db.commit()
    db.refresh(author)
    return author

@router.delete("/{author_id}", dependencies=[Depends(require_editor)])
async def delete_author(author_id: int, db: Session = Depends(get_db)):
    author = db.query(Author).filter(Author.id == author_id).first()
    if not author:
        raise HTTPException(status_code=404, detail="Author not found")

    db.delete(author)
    db.commit()
    return {"message": "Author deleted successfully"}