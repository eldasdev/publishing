#!/usr/bin/env python3
"""
Quick setup script for the Academic Publishing Platform.
Run this once to set up everything.
"""

import os
import sys
import subprocess

def run_command(command, cwd=None):
    """Run a command in the specified directory"""
    try:
        result = subprocess.run(command, shell=True, cwd=cwd, capture_output=True, text=True, check=True)
        return True, result.stdout
    except subprocess.CalledProcessError as e:
        return False, e.stderr

def main():
    print("🚀 Setting up Academic Publishing Platform")
    print("=" * 50)

    # Check if we're in the right directory
    if not os.path.exists('backend') or not os.path.exists('frontend'):
        print("❌ Please run this script from the project root directory")
        return False

    # Setup backend
    print("\n[1/4] Setting up backend...")
    success, output = run_command("python -m venv venv", cwd="backend")
    if not success:
        print(f"❌ Failed to create virtual environment: {output}")
        return False

    success, output = run_command("venv\\Scripts\\activate && pip install -r requirements.txt", cwd="backend")
    if not success:
        print(f"❌ Failed to install backend dependencies: {output}")
        return False

    success, output = run_command("venv\\Scripts\\activate && python init_database.py", cwd="backend")
    if not success:
        print(f"❌ Failed to setup database: {output}")
        return False

    print("✅ Backend setup complete!")

    # Setup frontend
    print("\n[2/4] Setting up frontend...")
    success, output = run_command("npm install", cwd="frontend")
    if not success:
        print(f"❌ Failed to install frontend dependencies: {output}")
        return False

    print("✅ Frontend setup complete!")

    # Verify setup
    print("\n[3/4] Verifying setup...")
    success, output = run_command("venv\\Scripts\\activate && python -c \"from app.main import app; print('Backend imports work!')\"", cwd="backend")
    if not success:
        print(f"❌ Backend verification failed: {output}")
        return False

    success, output = run_command("npm run build", cwd="frontend")
    if not success:
        print(f"❌ Frontend verification failed: {output}")
        return False

    print("✅ Setup verification complete!")

    # Final instructions
    print("\n[4/4] Setup complete! 🎉")
    print("\nTo run the application:")
    print("1. Backend: cd backend && venv\\Scripts\\activate && uvicorn app.main:app --reload")
    print("2. Frontend: cd frontend && npm run dev")
    print("\nURLs:")
    print("- Frontend: http://localhost:5173")
    print("- Backend API: http://localhost:8000")
    print("- API Docs: http://localhost:8000/docs")

    return True

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)