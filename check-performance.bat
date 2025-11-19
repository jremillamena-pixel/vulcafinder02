@echo off
echo ==========================================
echo    VulcaFinder - Performance Monitor
echo ==========================================
echo.

echo Checking network and tunnel performance...
echo.

REM Check if Expo is running
echo 1. Checking Expo status...
netstat -an | findstr :19000 >nul
if %errorlevel%==0 (
    echo   ✓ Expo Metro server is running on port 19000
) else (
    echo   ✗ Expo Metro server is NOT running
)

netstat -an | findstr :19006 >nul
if %errorlevel%==0 (
    echo   ✓ Expo web server is running on port 19006
) else (
    echo   ✗ Expo web server is NOT running
)

echo.
echo 2. Checking tunnel connectivity...
ping 8.8.8.8 -n 1 >nul
if %errorlevel%==0 (
    echo   ✓ Internet connection is active
) else (
    echo   ✗ No internet connection detected
)

echo.
echo 3. Checking system resources...
echo   Memory usage:
wmic OS get TotalVisibleMemorySize,FreePhysicalMemory /format:list | findstr =

echo.
echo 4. Cache status:
if exist ".expo" (
    echo   ✓ Expo cache directory exists
    for /f %%i in ('dir ".expo" /s /-c ^| find "File(s)"') do echo   Cache size: %%i
) else (
    echo   ✓ No cache directory (clean state)
)

if exist "node_modules\.cache" (
    echo   ✓ Node modules cache exists
    for /f %%i in ('dir "node_modules\.cache" /s /-c ^| find "File(s)"') do echo   Node cache size: %%i
) else (
    echo   ✓ No node cache (clean state)
)

echo.
echo 5. Performance recommendations:
echo   - Use 'quick-tunnel.bat' for fastest startup
echo   - Use 'start-mobile.bat' option 2 for optimized tunnel
echo   - Clear cache periodically with: npm run clean:cache
echo   - For local network only, use LAN mode (faster)
echo.

pause