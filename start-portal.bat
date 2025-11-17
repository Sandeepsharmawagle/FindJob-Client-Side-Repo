@echo off
echo Starting Job Application Portal...

echo Starting MongoDB...
net start MongoDB >nul 2>&1
if %errorlevel% == 0 (
    echo MongoDB started successfully
) else (
    echo MongoDB may already be running or not installed as a service
    echo Please ensure MongoDB is running before proceeding
)

echo.
echo Starting Backend Server...
cd server
start "Backend Server" cmd /k "npm run dev"
cd ..

echo.
echo Starting Frontend Server...
cd client
start "Frontend Server" cmd /k "npm start"
cd ..

echo.
echo Job Application Portal startup initiated!
echo Frontend will be available at http://localhost:3000
echo Backend API will be available at http://localhost:5000
echo.
echo Please wait for both servers to fully start...
pause