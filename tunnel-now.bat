@echo off
echo Starting VulcaFinder with cross-network sharing...
echo.

REM Kill any existing processes on ports
echo Clearing ports...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :8081') do taskkill /pid %%a /f 2>nul

REM Start Expo in localhost mode first
echo Starting Expo server...
start "VulcaFinder Server" cmd /k "npx expo start --localhost --clear"

REM Wait for server to start
echo Waiting for server to initialize...
timeout /t 10 /nobreak

REM Create ngrok tunnel
echo Creating tunnel for cross-network access...
start "VulcaFinder Tunnel" cmd /k "ngrok http 8081 --region=us"

echo.
echo ========================================
echo VulcaFinder is now running with tunnel!
echo ========================================
echo.
echo 1. Check the first window for the QR code
echo 2. Check the second window for the ngrok URL
echo 3. Share either the QR code or ngrok URL
echo.
echo For mobile: Scan QR code with Expo Go
echo For web: Use the ngrok URL in browser
echo.
pause