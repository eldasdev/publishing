@echo off
echo Starting Academic Publishing Platform Frontend
echo.

cd frontend

echo Installing dependencies (if needed)...
npm install

echo Starting Vite development server...
npm run dev

pause