from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
from .author import AuthorBase
from .topic import TopicBase
from ..models.publication import PublicationType, AccessLevel

class PublicationBase(BaseModel):
    title: str
    subtitle: Optional[str] = None
    abstract: Optional[str] = None
    content: Optional[str] = None
    publication_type: PublicationType
    access_level: AccessLevel = AccessLevel.FREE
    doi: Optional[str] = None
    isbn: Optional[str] = None
    publication_date: datetime
    pages: Optional[int] = None
    word_count: Optional[int] = None
    pdf_url: Optional[str] = None
    cover_image_url: Optional[str] = None
    collection_id: Optional[int] = None

class PublicationCreate(PublicationBase):
    author_ids: List[int] = []
    topic_ids: List[int] = []

class PublicationUpdate(BaseModel):
    title: Optional[str] = None
    subtitle: Optional[str] = None
    abstract: Optional[str] = None
    content: Optional[str] = None
    publication_type: Optional[PublicationType] = None
    access_level: Optional[AccessLevel] = None
    doi: Optional[str] = None
    isbn: Optional[str] = None
    publication_date: Optional[datetime] = None
    pages: Optional[int] = None
    word_count: Optional[int] = None
    pdf_url: Optional[str] = None
    cover_image_url: Optional[str] = None
    collection_id: Optional[int] = None
    author_ids: Optional[List[int]] = None
    topic_ids: Optional[List[int]] = None
    is_published: Optional[bool] = None
    featured: Optional[bool] = None

class PublicationInDB(PublicationBase):
    id: int
    is_published: bool
    featured: bool
    created_at: datetime
    updated_at: Optional[datetime]
    authors: List[AuthorBase] = []
    topics: List[TopicBase] = []

    class Config:
        from_attributes = True

class PublicationSearch(BaseModel):
    query: Optional[str] = None
    publication_type: Optional[PublicationType] = None
    access_level: Optional[AccessLevel] = None
    topic_ids: Optional[List[int]] = None
    author_ids: Optional[List[int]] = None
    collection_id: Optional[int] = None
    featured: Optional[bool] = None
    is_published: Optional[bool] = True
    skip: int = 0
    limit: int = 20

class PublicationList(BaseModel):
    publications: List[PublicationInDB]
    total: int