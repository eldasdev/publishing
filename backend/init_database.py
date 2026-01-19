#!/usr/bin/env python3
"""
Database initialization script.
Run this once to set up the database with tables and sample data.
"""

import os
import sys
sys.path.append('.')

from app.database.session import engine, Base
from app.database.sample_data import create_sample_data
from app.models.user import User
from app.auth.password import get_password_hash
from app.models.user import UserRole
from sqlalchemy.orm import sessionmaker

def init_database():
    """Initialize database with tables and sample data"""

    print("🔧 Creating database tables...")
    try:
        Base.metadata.create_all(bind=engine)
        print("✅ Database tables created successfully")
    except Exception as e:
        print(f"❌ Error creating tables: {e}")
        return False

    print("🔄 Checking for existing users...")
    SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    db = SessionLocal()

    try:
        user_count = db.query(User).count()
        if user_count > 0:
            print(f"ℹ️  Database already has {user_count} users, skipping user creation")
        else:
            print("👤 Creating test users...")

            # Create test users
            test_users = [
                {
                    "email": "user@academicpress.com",
                    "password": "user123",
                    "full_name": "Regular User",
                    "role": UserRole.READER,
                    "institution": "Test University"
                },
                {
                    "email": "editor@academicpress.com",
                    "password": "editor123",
                    "full_name": "Content Editor",
                    "role": UserRole.EDITOR,
                    "institution": "Academic Press"
                },
                {
                    "email": "admin@academicpress.com",
                    "password": "admin123",
                    "full_name": "System Administrator",
                    "role": UserRole.ADMIN,
                    "institution": "Academic Press"
                }
            ]

            for user_data in test_users:
                user = User(
                    email=user_data["email"],
                    hashed_password=get_password_hash(user_data["password"]),
                    full_name=user_data["full_name"],
                    role=user_data["role"],
                    institution=user_data["institution"],
                    is_active=True
                )
                db.add(user)

            db.commit()
            print(f"✅ Created {len(test_users)} test users")

        # Load sample publications if needed
        try:
            from app.models.publication import Publication
            pub_count = db.query(Publication).count()
            if pub_count == 0:
                print("📚 Loading sample publications...")
                create_sample_data(db)
                print("✅ Sample publications loaded")
            else:
                print(f"ℹ️  Database already has {pub_count} publications")
        except Exception as e:
            print(f"⚠️  Error loading sample publications: {e}")

    except Exception as e:
        print(f"❌ Error initializing data: {e}")
        db.rollback()
        return False
    finally:
        db.close()

    print("\n🎉 Database initialization complete!")
    print(f"📁 Database file: {os.path.abspath('publishing.db')}")
    print("\n📋 Test Credentials:")
    print("   Regular User: user@academicpress.com / user123")
    print("   Editor: editor@academicpress.com / editor123")
    print("   Admin: admin@academicpress.com / admin123")

    return True

if __name__ == "__main__":
    init_database()