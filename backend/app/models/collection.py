from sqlalchemy import Column, Integer, String, Text, DateTime, Boolean
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from ..database.base import Base

class Collection(Base):
    __tablename__ = "collections"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    slug = Column(String, nullable=False, unique=True)
    cover_image_url = Column(String, nullable=True)
    is_active = Column(Boolean, default=True)
    featured = Column(Boolean, default=False)

    # Metadata
    publication_count = Column(Integer, default=0)
    total_pages = Column(Integer, default=0)

    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    publications = relationship("Publication", back_populates="collection")