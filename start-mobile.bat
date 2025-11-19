@echo off
echo ==========================================
echo    VulcaFinder - Optimized Mobile Start
echo ==========================================
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing dependencies...
    npm install
    echo.
)

REM Clear any existing cache for fresh start
echo Clearing cache for optimal performance...
if exist ".expo" rmdir /s /q ".expo"
if exist "node_modules\.cache" rmdir /s /q "node_modules\.cache"
echo.

REM Set environment for production-like performance
set NODE_ENV=development
set EXPO_DEVTOOLS_LISTEN_ADDRESS=0.0.0.0
set EXPO_USE_FAST_RESOLVER=1

echo Choose your connection method:
echo 1. Tunnel (ngrok) - Works across networks but slower
echo 2. Tunnel Fast - Optimized tunnel with production settings
echo 3. LAN - Faster, same network only
echo 4. Localhost - Fastest, same device only
echo.
set /p choice="Enter your choice (1-4): "

if "%choice%"=="1" (
    echo Starting with standard tunnel...
    npx expo start --tunnel --max-workers=4
) else if "%choice%"=="2" (
    echo Starting with optimized tunnel...
    npm run tunnel:optimized
) else if "%choice%"=="3" (
    echo Starting with LAN connection...
    npx expo start --lan --no-dev --minify
) else if "%choice%"=="4" (
    echo Starting with localhost...
    npx expo start --localhost --no-dev --minify
) else (
    echo Invalid choice, using optimized tunnel...
    npm run tunnel:optimized
)

echo.
echo App started! Scan the QR code with Expo Go app.
echo For better performance, use the production build option in Expo Go.
pause
