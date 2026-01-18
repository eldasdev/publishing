#!/usr/bin/env python3
"""
Script to create sample data for the Academic Publishing Platform.
Run this after setting up the database.
"""

from app.database.session import SessionLocal
from app.database.sample_data import create_sample_data

def main():
    db = SessionLocal()
    try:
        create_sample_data(db)
    finally:
        db.close()

if __name__ == "__main__":
    main()