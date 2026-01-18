from sqlalchemy import Column, Integer, String, Text, DateTime, Enum, Boolean, Float, ForeignKey
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from ..database.base import Base
import enum

class PublicationType(str, enum.Enum):
    ARTICLE = "article"
    CASE_STUDY = "case_study"
    BOOK = "book"
    BOOK_CHAPTER = "book_chapter"
    TEACHING_NOTE = "teaching_note"

class AccessLevel(str, enum.Enum):
    FREE = "free"
    PAID = "paid"
    INSTITUTIONAL = "institutional"

class Publication(Base):
    __tablename__ = "publications"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    subtitle = Column(String, nullable=True)
    abstract = Column(Text, nullable=True)
    content = Column(Text, nullable=True)  # For web-readable content
    publication_type = Column(Enum(PublicationType), nullable=False)
    access_level = Column(Enum(AccessLevel), default=AccessLevel.FREE, nullable=False)

    # Metadata
    doi = Column(String, nullable=True)
    isbn = Column(String, nullable=True)
    publication_date = Column(DateTime, nullable=False)
    pages = Column(Integer, nullable=True)
    word_count = Column(Integer, nullable=True)

    # Files
    pdf_url = Column(String, nullable=True)
    cover_image_url = Column(String, nullable=True)

    # Status
    is_published = Column(Boolean, default=False)
    featured = Column(Boolean, default=False)

    # Collections/Series
    collection_id = Column(Integer, ForeignKey("collections.id"), nullable=True)

    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    authors = relationship("PublicationAuthor", back_populates="publication")
    topics = relationship("PublicationTopic", back_populates="publication")
    collection = relationship("Collection", back_populates="publications")

class PublicationAuthor(Base):
    __tablename__ = "publication_authors"

    id = Column(Integer, primary_key=True, index=True)
    publication_id = Column(Integer, ForeignKey("publications.id"), nullable=False)
    author_id = Column(Integer, ForeignKey("authors.id"), nullable=False)
    author_order = Column(Integer, nullable=False)  # For author ordering

    publication = relationship("Publication", back_populates="authors")
    author = relationship("Author")

class PublicationTopic(Base):
    __tablename__ = "publication_topics"

    id = Column(Integer, primary_key=True, index=True)
    publication_id = Column(Integer, ForeignKey("publications.id"), nullable=False)
    topic_id = Column(Integer, ForeignKey("topics.id"), nullable=False)

    publication = relationship("Publication", back_populates="topics")
    topic = relationship("Topic")