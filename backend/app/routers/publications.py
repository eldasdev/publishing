from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session, joinedload
from sqlalchemy import or_, and_, func
from typing import List, Optional
from ..database.session import get_db
from ..models.publication import Publication, PublicationAuthor, PublicationTopic, PublicationType, AccessLevel
from ..models.author import Author
from ..models.topic import Topic
from ..schemas.publication import (
    PublicationCreate, PublicationUpdate, PublicationInDB,
    PublicationSearch, PublicationList
)
from ..auth.dependencies import get_current_user_optional, get_current_active_user, require_editor, require_admin
from ..models.user import User

router = APIRouter()

@router.get("/", response_model=PublicationList)
async def get_publications(
    db: Session = Depends(get_db),
    query: Optional[str] = None,
    publication_type: Optional[PublicationType] = None,
    access_level: Optional[AccessLevel] = None,
    topic_ids: Optional[List[int]] = Query(None),
    author_ids: Optional[List[int]] = Query(None),
    collection_id: Optional[int] = None,
    featured: Optional[bool] = None,
    is_published: bool = True,
    skip: int = 0,
    limit: int = 20,
    current_user: Optional[User] = Depends(get_current_user_optional)
):
    # Base query with eager loading
    publications_query = db.query(Publication).options(
        joinedload(Publication.authors).joinedload(PublicationAuthor.author),
        joinedload(Publication.topics).joinedload(PublicationTopic.topic)
    )

    # Apply filters
    if is_published:
        publications_query = publications_query.filter(Publication.is_published == True)

    if query:
        search_filter = f"%{query}%"
        publications_query = publications_query.filter(
            or_(
                Publication.title.ilike(search_filter),
                Publication.abstract.ilike(search_filter),
                Publication.content.ilike(search_filter)
            )
        )

    if publication_type:
        publications_query = publications_query.filter(Publication.publication_type == publication_type)

    if access_level:
        publications_query = publications_query.filter(Publication.access_level == access_level)

    if topic_ids:
        publications_query = publications_query.filter(
            Publication.id.in_(
                db.query(PublicationTopic.publication_id).filter(
                    PublicationTopic.topic_id.in_(topic_ids)
                )
            )
        )

    if author_ids:
        publications_query = publications_query.filter(
            Publication.id.in_(
                db.query(PublicationAuthor.publication_id).filter(
                    PublicationAuthor.author_id.in_(author_ids)
                )
            )
        )

    if collection_id:
        publications_query = publications_query.filter(Publication.collection_id == collection_id)

    if featured is not None:
        publications_query = publications_query.filter(Publication.featured == featured)

    # Get total count
    total = publications_query.count()

    # Apply pagination
    publications = publications_query.offset(skip).limit(limit).all()

    return PublicationList(publications=publications, total=total)

@router.get("/{publication_id}", response_model=PublicationInDB)
async def get_publication(
    publication_id: int,
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_current_user_optional)
):
    publication = db.query(Publication).options(
        joinedload(Publication.authors).joinedload(PublicationAuthor.author),
        joinedload(Publication.topics).joinedload(PublicationTopic.topic),
        joinedload(Publication.collection)
    ).filter(Publication.id == publication_id).first()

    if not publication:
        raise HTTPException(status_code=404, detail="Publication not found")

    # Check if user can access this publication
    if not publication.is_published and (not current_user or current_user.role not in ['admin', 'editor']):
        raise HTTPException(status_code=404, detail="Publication not found")

    return publication

@router.post("/", response_model=PublicationInDB, dependencies=[Depends(require_editor)])
async def create_publication(
    publication: PublicationCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    # Create publication
    db_publication = Publication(
        **publication.model_dump(exclude={'author_ids', 'topic_ids'})
    )
    db.add(db_publication)
    db.flush()  # Get the publication ID

    # Add authors
    for i, author_id in enumerate(publication.author_ids):
        pub_author = PublicationAuthor(
            publication_id=db_publication.id,
            author_id=author_id,
            author_order=i
        )
        db.add(pub_author)

    # Add topics
    for topic_id in publication.topic_ids:
        pub_topic = PublicationTopic(
            publication_id=db_publication.id,
            topic_id=topic_id
        )
        db.add(pub_topic)

    db.commit()
    db.refresh(db_publication)
    return db_publication

@router.put("/{publication_id}", response_model=PublicationInDB, dependencies=[Depends(require_editor)])
async def update_publication(
    publication_id: int,
    publication_update: PublicationUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    publication = db.query(Publication).filter(Publication.id == publication_id).first()
    if not publication:
        raise HTTPException(status_code=404, detail="Publication not found")

    # Update publication fields
    update_data = publication_update.model_dump(exclude_unset=True, exclude={'author_ids', 'topic_ids'})
    for field, value in update_data.items():
        setattr(publication, field, value)

    # Update authors if provided
    if publication_update.author_ids is not None:
        # Remove existing authors
        db.query(PublicationAuthor).filter(PublicationAuthor.publication_id == publication_id).delete()

        # Add new authors
        for i, author_id in enumerate(publication_update.author_ids):
            pub_author = PublicationAuthor(
                publication_id=publication_id,
                author_id=author_id,
                author_order=i
            )
            db.add(pub_author)

    # Update topics if provided
    if publication_update.topic_ids is not None:
        # Remove existing topics
        db.query(PublicationTopic).filter(PublicationTopic.publication_id == publication_id).delete()

        # Add new topics
        for topic_id in publication_update.topic_ids:
            pub_topic = PublicationTopic(
                publication_id=publication_id,
                topic_id=topic_id
            )
            db.add(pub_topic)

    db.commit()
    db.refresh(publication)
    return publication

@router.delete("/{publication_id}", dependencies=[Depends(require_admin)])
async def delete_publication(
    publication_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    publication = db.query(Publication).filter(Publication.id == publication_id).first()
    if not publication:
        raise HTTPException(status_code=404, detail="Publication not found")

    db.delete(publication)
    db.commit()
    return {"message": "Publication deleted successfully"}