@echo off
echo ==========================================
echo    VulcaFinder - Quick Tunnel Start
echo ==========================================
echo.

REM Set performance environment
set NODE_ENV=production
set EXPO_USE_FAST_RESOLVER=1
set EXPO_USE_HERMES=1

echo Starting optimized tunnel for instant sharing...
echo This will use production settings for best performance.
echo.

REM Start with optimized tunnel settings
npx expo start --tunnel --no-dev --minify --max-workers=4 --clear

echo.
echo Quick tunnel started!
echo Scan the QR code with Expo Go for instant access.
pause