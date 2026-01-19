@echo off
echo Starting Academic Publishing Platform Backend
echo.

cd backend

echo Activating virtual environment...
call venv\Scripts\activate

echo Starting FastAPI server...
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

pause