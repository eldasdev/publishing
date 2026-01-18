from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
from .publication import PublicationInDB

class CollectionBase(BaseModel):
    title: str
    description: Optional[str] = None
    slug: str
    cover_image_url: Optional[str] = None
    is_active: bool = True
    featured: bool = False

class CollectionCreate(CollectionBase):
    pass

class CollectionUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    slug: Optional[str] = None
    cover_image_url: Optional[str] = None
    is_active: Optional[bool] = None
    featured: Optional[bool] = None

class CollectionInDB(CollectionBase):
    id: int
    publication_count: int
    total_pages: int
    created_at: datetime
    updated_at: Optional[datetime]
    publications: List[PublicationInDB] = []

    class Config:
        from_attributes = True