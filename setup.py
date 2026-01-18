#!/usr/bin/env python3
"""
Simple setup script for the Academic Publishing Platform with SQLite.
This creates the virtual environment, installs dependencies, and sets up the database.
"""

import os
import sys
import subprocess

def run_command(command, description):
    """Run a command and handle errors"""
    print(f"🔧 {description}...")
    try:
        result = subprocess.run(command, shell=True, check=True, capture_output=True, text=True)
        print(f"✅ {description} completed")
        return True
    except subprocess.CalledProcessError as e:
        print(f"❌ Error in {description}: {e}")
        print(f"Output: {e.output}")
        return False

def main():
    print("🚀 Setting up Academic Publishing Platform with SQLite")
    print("=" * 50)

    # Check Python version
    python_version = sys.version_info
    print(f"🐍 Python version: {python_version.major}.{python_version.minor}.{python_version.micro}")

    if python_version < (3, 8):
        print("❌ Python 3.8 or higher is required")
        return False

    # Create virtual environment
    if not run_command("python -m venv venv", "Creating virtual environment"):
        return False

    # Activate virtual environment and install dependencies
    activate_cmd = "venv\\Scripts\\activate" if os.name == 'nt' else "source venv/bin/activate"
    pip_upgrade = f"{activate_cmd} && python -m pip install --upgrade pip"
    install_deps = f"{activate_cmd} && pip install -r backend/requirements.txt"

    if not run_command(pip_upgrade, "Upgrading pip"):
        return False

    if not run_command(install_deps, "Installing dependencies"):
        return False

    # Setup database
    setup_db_cmd = f"{activate_cmd} && python backend/setup_db.py"
    if not run_command(setup_db_cmd, "Setting up database"):
        return False

    print("\n🎉 Setup complete!")
    print("\nTo run the application:")
    print("1. Activate environment:")
    if os.name == 'nt':
        print("   venv\\Scripts\\activate")
    else:
        print("   source venv/bin/activate")
    print("2. Start backend: cd backend && uvicorn app.main:app --reload")
    print("3. Start frontend: cd frontend && npm run dev")
    print("\nURLs:")
    print("- Frontend: http://localhost:5173")
    print("- Backend API: http://localhost:8000")
    print("- API Docs: http://localhost:8000/docs")

    return True

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)