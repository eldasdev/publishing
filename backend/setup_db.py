#!/usr/bin/env python3
"""
Simple database setup script for SQLite.
This creates the database and tables automatically.
"""

from app.database.session import engine, Base
from app.database.sample_data import create_sample_data
import os

def setup_database():
    """Create database tables and optionally load sample data"""

    print("🔧 Setting up SQLite database...")

    # Create all tables
    Base.metadata.create_all(bind=engine)
    print("✅ Database tables created successfully!")

    # Ask if user wants sample data
    response = input("\n📚 Would you like to load sample data? (y/n): ").lower().strip()

    if response in ['y', 'yes']:
        print("📥 Loading sample data...")
        # Create a new session for sample data
        from sqlalchemy.orm import sessionmaker
        SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
        db = SessionLocal()
        try:
            create_sample_data(db)
        finally:
            db.close()
    else:
        print("ℹ️  Skipping sample data. You can run 'python create_sample_data.py' later if needed.")

    print("\n🎉 Database setup complete!")
    print(f"📁 Database file: {os.path.abspath('publishing.db')}")

if __name__ == "__main__":
    setup_database()