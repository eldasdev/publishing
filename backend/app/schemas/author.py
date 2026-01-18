from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class AuthorBase(BaseModel):
    name: str
    bio: Optional[str] = None
    institution: Optional[str] = None
    email: Optional[str] = None
    website: Optional[str] = None
    orcid: Optional[str] = None
    profile_image_url: Optional[str] = None

class AuthorCreate(AuthorBase):
    pass

class AuthorUpdate(BaseModel):
    name: Optional[str] = None
    bio: Optional[str] = None
    institution: Optional[str] = None
    email: Optional[str] = None
    website: Optional[str] = None
    orcid: Optional[str] = None
    profile_image_url: Optional[str] = None

class AuthorInDB(AuthorBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime]

    class Config:
        from_attributes = True