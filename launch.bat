@echo off
title Know-It-All Launcher
echo Launching Know-It-All...
cd /d C:\dev\know-it-all

:: Kill any existing node process listening on port 5173
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :5173 ^| findstr LISTENING') do taskkill /F /PID %%a >nul 2>&1

:: Build and launch fresh preview server
:: Build only: the checks and tests run in CI and with "npm run check".
echo Building...
call npm run build:only

echo Starting server...
start /b npx vite preview --port 5173 --host
powershell -Command "Start-Sleep -Seconds 2"
start http://localhost:5173/
