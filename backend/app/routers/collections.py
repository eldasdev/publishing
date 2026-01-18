from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session, joinedload
from typing import List
from ..database.session import get_db
from ..models.collection import Collection
from ..schemas.collection import CollectionCreate, CollectionUpdate, CollectionInDB
from ..auth.dependencies import require_editor

router = APIRouter()

@router.get("/", response_model=List[CollectionInDB])
async def get_collections(
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = 100,
    featured: bool = None
):
    collections_query = db.query(Collection).options(
        joinedload(Collection.publications)
    )

    if featured is not None:
        collections_query = collections_query.filter(Collection.featured == featured)

    collections = collections_query.filter(Collection.is_active == True).offset(skip).limit(limit).all()
    return collections

@router.get("/{collection_id}", response_model=CollectionInDB)
async def get_collection(collection_id: int, db: Session = Depends(get_db)):
    collection = db.query(Collection).options(
        joinedload(Collection.publications).joinedload(Collection.publications)
    ).filter(Collection.id == collection_id).first()

    if not collection:
        raise HTTPException(status_code=404, detail="Collection not found")
    return collection

@router.post("/", response_model=CollectionInDB, dependencies=[Depends(require_editor)])
async def create_collection(collection: CollectionCreate, db: Session = Depends(get_db)):
    db_collection = Collection(**collection.model_dump())
    db.add(db_collection)
    db.commit()
    db.refresh(db_collection)
    return db_collection

@router.put("/{collection_id}", response_model=CollectionInDB, dependencies=[Depends(require_editor)])
async def update_collection(
    collection_id: int,
    collection_update: CollectionUpdate,
    db: Session = Depends(get_db)
):
    collection = db.query(Collection).filter(Collection.id == collection_id).first()
    if not collection:
        raise HTTPException(status_code=404, detail="Collection not found")

    update_data = collection_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(collection, field, value)

    db.commit()
    db.refresh(collection)
    return collection

@router.delete("/{collection_id}", dependencies=[Depends(require_editor)])
async def delete_collection(collection_id: int, db: Session = Depends(get_db)):
    collection = db.query(Collection).filter(Collection.id == collection_id).first()
    if not collection:
        raise HTTPException(status_code=404, detail="Collection not found")

    db.delete(collection)
    db.commit()
    return {"message": "Collection deleted successfully"}