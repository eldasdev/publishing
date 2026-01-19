from sqlalchemy.orm import Session
from ..models.user import User, UserRole
from ..models.author import Author
from ..models.topic import Topic
from ..models.collection import Collection
from ..models.publication import Publication, PublicationAuthor, PublicationTopic, PublicationType, AccessLevel
from ..auth.password import get_password_hash
from datetime import datetime, timedelta
import random

def create_sample_data(db: Session):
    """Create sample data for development and testing"""

    # Create admin user
    admin_user = User(
        email="admin@academicpress.com",
        hashed_password=get_password_hash("admin123"),
        full_name="System Administrator",
        role=UserRole.ADMIN,
        institution="Academic Press",
        is_active=True
    )
    db.add(admin_user)
    db.flush()

    # Create editor user
    editor_user = User(
        email="editor@academicpress.com",
        hashed_password=get_password_hash("editor123"),
        full_name="Content Editor",
        role=UserRole.EDITOR,
        institution="Academic Press",
        is_active=True
    )
    db.add(editor_user)
    db.flush()

    # Create regular user
    regular_user = User(
        email="user@academicpress.com",
        hashed_password=get_password_hash("user123"),
        full_name="Regular User",
        role=UserRole.READER,
        institution="Test University",
        is_active=True
    )
    db.add(regular_user)
    db.flush()

    # Create sample authors
    authors_data = [
        {
            "name": "Dr. Sarah Johnson",
            "bio": "Healthcare informatics specialist with 15 years of experience in digital health implementation and research.",
            "institution": "Harvard Medical School",
            "email": "sarah.johnson@harvard.edu",
            "website": "https://www.sarahjohnson-research.com",
            "orcid": "0000-0001-2345-6789"
        },
        {
            "name": "Prof. Robert Williams",
            "bio": "Leading expert in corporate sustainability and business ethics with extensive consulting experience.",
            "institution": "Stanford Graduate School of Business",
            "email": "robert.williams@stanford.edu",
            "orcid": "0000-0002-3456-7890"
        },
        {
            "name": "Dr. Emily Rodriguez",
            "bio": "AI ethics researcher focusing on responsible technology development and deployment.",
            "institution": "MIT Media Lab",
            "email": "emily.rodriguez@mit.edu",
            "orcid": "0000-0003-4567-8901"
        },
        {
            "name": "Dr. Michael Chen",
            "bio": "Telemedicine specialist and healthcare technology consultant.",
            "institution": "Johns Hopkins Medicine",
            "email": "michael.chen@jhmi.edu",
            "orcid": "0000-0004-5678-9012"
        },
        {
            "name": "Prof. Lisa Park",
            "bio": "Digital transformation expert with focus on organizational change management.",
            "institution": "Wharton School, University of Pennsylvania",
            "email": "lisa.park@wharton.upenn.edu",
            "orcid": "0000-0005-6789-0123"
        }
    ]

    authors = []
    for author_data in authors_data:
        author = Author(**author_data)
        db.add(author)
        authors.append(author)

    db.flush()

    # Create sample topics
    topics_data = [
        {"name": "Healthcare", "description": "Medical and healthcare related topics", "slug": "healthcare"},
        {"name": "Digital Transformation", "description": "Technology-driven organizational change", "slug": "digital-transformation"},
        {"name": "Artificial Intelligence", "description": "AI applications and implications", "slug": "artificial-intelligence"},
        {"name": "Sustainability", "description": "Environmental and social responsibility", "slug": "sustainability"},
        {"name": "Business Strategy", "description": "Strategic management and planning", "slug": "business-strategy"},
        {"name": "Telemedicine", "description": "Remote healthcare delivery", "slug": "telemedicine"},
        {"name": "Ethics", "description": "Ethical considerations in technology and business", "slug": "ethics"},
        {"name": "Innovation", "description": "Creative processes and technological advancement", "slug": "innovation"}
    ]

    topics = []
    for topic_data in topics_data:
        topic = Topic(**topic_data)
        db.add(topic)
        topics.append(topic)

    db.flush()

    # Create sample collections
    collections_data = [
        {
            "title": "Digital Health Innovation Series",
            "description": "A comprehensive collection exploring the intersection of healthcare and digital technologies.",
            "slug": "digital-health-innovation",
            "is_active": True,
            "featured": True
        },
        {
            "title": "Business Strategy in the Digital Age",
            "description": "Case studies and research on strategic decision-making in technology-driven markets.",
            "slug": "business-strategy-digital-age",
            "is_active": True,
            "featured": False
        },
        {
            "title": "Sustainable Business Practices",
            "description": "Research and case studies on corporate sustainability and ethical business practices.",
            "slug": "sustainable-business-practices",
            "is_active": True,
            "featured": True
        }
    ]

    collections = []
    for collection_data in collections_data:
        collection = Collection(**collection_data)
        db.add(collection)
        collections.append(collection)

    db.flush()

    # Create sample publications
    publications_data = [
        {
            "title": "Digital Transformation in Healthcare: A Comprehensive Analysis",
            "subtitle": "Examining the impact of technology on patient care and organizational efficiency",
            "abstract": "This comprehensive study explores how digital technologies are reshaping healthcare delivery, from electronic health records to AI-driven diagnostics. The research examines implementation strategies, challenges faced by healthcare organizations, and measurable outcomes in patient care quality and operational efficiency.",
            "content": """
            <h2>Introduction</h2>
            <p>The healthcare industry stands at the forefront of digital transformation, with technology increasingly becoming a cornerstone of medical practice and healthcare administration. This comprehensive analysis examines the multifaceted impact of digital technologies on healthcare delivery systems worldwide.</p>

            <h2>Electronic Health Records (EHR) Implementation</h2>
            <p>The transition from paper-based to electronic health records represents one of the most significant changes in healthcare documentation. Our study of 150 healthcare facilities reveals that successful EHR implementation can reduce administrative costs by up to 30% while improving patient safety through better medication tracking and allergy documentation.</p>

            <h2>AI-Driven Diagnostics</h2>
            <p>Artificial intelligence applications in medical imaging and diagnostic processes are revolutionizing early disease detection. Machine learning algorithms have demonstrated accuracy rates exceeding 95% in identifying conditions such as diabetic retinopathy and certain cancers, often outperforming human specialists in specific diagnostic tasks.</p>
            """,
            "publication_type": PublicationType.ARTICLE,
            "access_level": AccessLevel.FREE,
            "doi": "10.1234/abcd.2024.001",
            "publication_date": datetime.now() - timedelta(days=15),
            "pages": 24,
            "word_count": 8500,
            "is_published": True,
            "featured": True,
            "collection_id": collections[0].id
        },
        {
            "title": "Sustainable Business Practices: Case Studies from Fortune 500 Companies",
            "subtitle": "Real-world examples of corporate sustainability initiatives",
            "abstract": "This case study collection examines how leading corporations are implementing sustainable business practices. Through detailed analysis of Fortune 500 companies, we explore successful sustainability strategies, measurement frameworks, and the business case for environmental responsibility.",
            "publication_type": PublicationType.CASE_STUDY,
            "access_level": AccessLevel.PAID,
            "doi": "10.1234/abcd.2024.002",
            "publication_date": datetime.now() - timedelta(days=10),
            "pages": 45,
            "word_count": 12000,
            "is_published": True,
            "featured": True,
            "collection_id": collections[2].id
        },
        {
            "title": "AI Ethics in Healthcare Decision Making",
            "subtitle": "Balancing technological advancement with human values",
            "abstract": "As artificial intelligence becomes increasingly integrated into healthcare decision-making processes, ethical considerations become paramount. This paper examines the ethical frameworks needed to guide AI implementation in medical contexts.",
            "publication_type": PublicationType.ARTICLE,
            "access_level": AccessLevel.FREE,
            "doi": "10.1234/abcd.2024.003",
            "publication_date": datetime.now() - timedelta(days=8),
            "pages": 18,
            "word_count": 6200,
            "is_published": True,
            "featured": False,
            "collection_id": collections[0].id
        },
        {
            "title": "Telemedicine Implementation Strategies: Lessons from COVID-19",
            "subtitle": "Accelerating digital healthcare delivery during crisis",
            "abstract": "The COVID-19 pandemic accelerated telemedicine adoption at an unprecedented rate. This comprehensive analysis examines implementation strategies, technological solutions, and lessons learned from rapid telemedicine deployment worldwide.",
            "publication_type": PublicationType.BOOK_CHAPTER,
            "access_level": AccessLevel.PAID,
            "doi": "10.1234/abcd.2024.004",
            "publication_date": datetime.now() - timedelta(days=5),
            "pages": 32,
            "word_count": 9800,
            "is_published": True,
            "featured": False,
            "collection_id": collections[1].id
        }
    ]

    publications = []
    for pub_data in publications_data:
        publication = Publication(**pub_data)
        db.add(publication)
        publications.append(publication)

    db.flush()

    # Create publication-author relationships
    publication_authors_data = [
        (publications[0], [authors[0], authors[3]]),  # Sarah Johnson and Michael Chen
        (publications[1], [authors[1]]),               # Robert Williams
        (publications[2], [authors[2]]),               # Emily Rodriguez
        (publications[3], [authors[3], authors[4]])    # Michael Chen and Lisa Park
    ]

    for publication, pub_authors in publication_authors_data:
        for i, author in enumerate(pub_authors):
            pub_author = PublicationAuthor(
                publication_id=publication.id,
                author_id=author.id,
                author_order=i
            )
            db.add(pub_author)

    # Create publication-topic relationships
    publication_topics_data = [
        (publications[0], [topics[0], topics[1], topics[2]]),  # Healthcare, Digital Transformation, AI
        (publications[1], [topics[3], topics[4]]),             # Sustainability, Business Strategy
        (publications[2], [topics[2], topics[6]]),             # AI, Ethics
        (publications[3], [topics[0], topics[5], topics[1]])   # Healthcare, Telemedicine, Digital Transformation
    ]

    for publication, pub_topics in publication_topics_data:
        for topic in pub_topics:
            pub_topic = PublicationTopic(
                publication_id=publication.id,
                topic_id=topic.id
            )
            db.add(pub_topic)

    # Update collection counts
    for collection in collections:
        collection.publication_count = len([p for p in publications if p.collection_id == collection.id])
        collection.total_pages = sum(p.pages or 0 for p in publications if p.collection_id == collection.id)

    db.commit()

    print("Sample data created successfully!")
    print(f"Created {len(authors)} authors, {len(topics)} topics, {len(collections)} collections, and {len(publications)} publications")