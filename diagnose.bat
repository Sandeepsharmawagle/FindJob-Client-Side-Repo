@echo off
echo === Job Application Portal Diagnostic Script ===
echo.

echo 1. Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% == 0 (
    echo    Node.js is installed
    for /f "tokens=*" %%i in ('node --version') do set node_version=%%i
    echo    Node.js version: %node_version%
    for /f "tokens=*" %%i in ('npm --version') do set npm_version=%%i
    echo    npm version: %npm_version%
) else (
    echo    ERROR: Node.js is not installed!
    echo    Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo.
echo 2. Checking MongoDB installation...
mongod --version >nul 2>&1
if %errorlevel% == 0 (
    echo    MongoDB is installed
) else (
    echo    WARNING: MongoDB is not installed locally
    echo    You'll need to use MongoDB Atlas or install MongoDB
)

echo.
echo 3. Checking project structure...
if exist "server\" (
    if exist "client\" (
        echo    Project structure looks correct
    ) else (
        echo    ERROR: client directory not found
        pause
        exit /b 1
    )
) else (
    echo    ERROR: server directory not found
    pause
    exit /b 1
)

echo.
echo 4. Checking server dependencies...
if exist "server\package.json" (
    cd server
    if exist "node_modules\" (
        echo    Server dependencies are installed
    ) else (
        echo    WARNING: Server dependencies not installed
        echo    Run 'npm install' in the server directory
    )
    
    if exist ".env" (
        echo    Server .env file exists
    ) else (
        echo    WARNING: Server .env file not found
        echo    Create a .env file in the server directory with required variables
    )
    
    if exist "uploads\" (
        echo    Uploads directory exists
    ) else (
        echo    Creating uploads directory...
        mkdir uploads
        echo    Uploads directory created
    )
    
    cd ..
) else (
    echo    ERROR: server\package.json not found
    pause
    exit /b 1
)

echo.
echo 5. Checking client dependencies...
if exist "client\package.json" (
    cd client
    if exist "node_modules\" (
        echo    Client dependencies are installed
    ) else (
        echo    WARNING: Client dependencies not installed
        echo    Run 'npm install' in the client directory
    )
    cd ..
) else (
    echo    ERROR: client\package.json not found
    pause
    exit /b 1
)

echo.
echo === Diagnostic Complete ===
echo.
echo Next steps:
echo 1. Make sure MongoDB is running
echo 2. Check that server\.env has correct values
echo 3. Run 'npm run dev' from the root directory to start both servers
echo.
pause