@echo off
echo ==========================================
echo      Starting WSA Project (Demo Mode)
echo ==========================================
echo.
echo This script will build and start the entire platform using Docker Compose.
echo Ensure Docker Desktop is running.
echo.
echo [1/4] Stopping any existing containers...
docker-compose down
echo.
echo [2/4] Building all services...
docker-compose build
echo.
echo [3/4] Starting Database and Frontend...
docker-compose up -d postgres frontend
echo.
echo Opening Frontend in browser...
start "" "http://localhost:3000/"
start "" "http://localhost:3000/admin/videos"
echo.
echo ==========================================
echo Frontend and Database are starting.
echo Backend startup is paused to prevent lag.
echo ==========================================
echo.
pause
echo.
echo [4/4] Starting Backend...
docker-compose up -d backend
echo.
pause
