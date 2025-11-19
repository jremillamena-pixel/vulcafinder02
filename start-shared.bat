@echo off
echo ==========================================
echo    VulcaFinder - Enhanced Network Sharing
echo ==========================================
echo.

REM Check dependencies
if not exist "node_modules" (
    echo Installing dependencies...
    npm install
    echo.
)

REM Clear cache for optimal performance
echo Optimizing for network sharing...
if exist ".expo" rmdir /s /q ".expo"
if exist "node_modules\.cache" rmdir /s /q "node_modules\.cache"
echo.

REM Set environment variables for better performance
set NODE_ENV=production
set EXPO_DEVTOOLS_LISTEN_ADDRESS=0.0.0.0
set EXPO_USE_FAST_RESOLVER=1
set EXPO_USE_HERMES=1

echo Choose sharing method:
echo 1. Expo Tunnel (Built-in) - Most reliable
echo 2. ngrok Web Tunnel - For web sharing
echo 3. ngrok Metro Tunnel - For mobile apps
echo 4. LAN + Web - Local network only
echo 5. All Methods - Complete sharing setup
echo.
set /p choice="Enter your choice (1-5): "

if "%choice%"=="1" (
    echo Starting Expo with built-in tunnel...
    npx expo start --tunnel --no-dev --minify --max-workers=4
) else if "%choice%"=="2" (
    echo Starting web server with ngrok tunnel...
    start "Expo Web" cmd /k "npx expo start --web --no-dev --minify"
    timeout /t 10 /nobreak
    echo Creating ngrok tunnel for web...
    ngrok http 19006
) else if "%choice%"=="3" (
    echo Starting metro server with ngrok tunnel...
    start "Expo Metro" cmd /k "npx expo start --no-dev --minify --port 19000"
    timeout /t 10 /nobreak
    echo Creating ngrok tunnel for metro...
    ngrok http 19000
) else if "%choice%"=="4" (
    echo Starting LAN mode with web interface...
    start "Expo Web" cmd /k "npx expo start --web --lan --no-dev --minify"
    start "Expo Mobile" cmd /k "npx expo start --lan --no-dev --minify"
    echo.
    echo Services started on LAN. Check the QR codes in both windows.
    pause
) else if "%choice%"=="5" (
    echo Setting up complete sharing environment...
    start "Expo Mobile" cmd /k "npx expo start --tunnel --no-dev --minify"
    timeout /t 5 /nobreak
    start "Expo Web" cmd /k "npx expo start --web --no-dev --minify --port 19007"
    timeout /t 10 /nobreak
    start "ngrok Web" cmd /k "ngrok http 19007"
    echo.
    echo Complete sharing setup launched!
    echo - Mobile: Use QR code from first window
    echo - Web: Use ngrok URL from third window
    pause
) else (
    echo Invalid choice, using Expo tunnel...
    npx expo start --tunnel --no-dev --minify --max-workers=4
)

echo.
echo Network sharing active!
echo Share the displayed URL or QR code with others.
pause
