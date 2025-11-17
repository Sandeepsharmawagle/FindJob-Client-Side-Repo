#!/bin/bash

echo "=== Job Application Portal Diagnostic Script ==="
echo ""

# Check Node.js installation
echo "1. Checking Node.js installation..."
if command -v node &> /dev/null; then
    echo "   Node.js version: $(node --version)"
    echo "   npm version: $(npm --version)"
else
    echo "   ERROR: Node.js is not installed!"
    echo "   Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo ""

# Check MongoDB installation
echo "2. Checking MongoDB installation..."
if command -v mongod &> /dev/null; then
    echo "   MongoDB is installed"
else
    echo "   WARNING: MongoDB is not installed locally"
    echo "   You'll need to use MongoDB Atlas or install MongoDB"
fi

echo ""

# Check project structure
echo "3. Checking project structure..."
if [ -d "server" ] && [ -d "client" ]; then
    echo "   Project structure looks correct"
else
    echo "   ERROR: Project structure is incorrect"
    echo "   Make sure you're in the root directory with server/ and client/ folders"
    exit 1
fi

echo ""

# Check server dependencies
echo "4. Checking server dependencies..."
if [ -f "server/package.json" ]; then
    cd server
    if [ -d "node_modules" ]; then
        echo "   Server dependencies are installed"
    else
        echo "   WARNING: Server dependencies not installed"
        echo "   Run 'npm install' in the server directory"
    fi
    
    # Check .env file
    if [ -f ".env" ]; then
        echo "   Server .env file exists"
    else
        echo "   WARNING: Server .env file not found"
        echo "   Create a .env file in the server directory with required variables"
    fi
    
    # Check uploads directory
    if [ -d "uploads" ]; then
        echo "   Uploads directory exists"
    else
        echo "   Creating uploads directory..."
        mkdir uploads
        echo "   Uploads directory created"
    fi
    
    cd ..
else
    echo "   ERROR: server/package.json not found"
    exit 1
fi

echo ""

# Check client dependencies
echo "5. Checking client dependencies..."
if [ -f "client/package.json" ]; then
    cd client
    if [ -d "node_modules" ]; then
        echo "   Client dependencies are installed"
    else
        echo "   WARNING: Client dependencies not installed"
        echo "   Run 'npm install' in the client directory"
    fi
    cd ..
else
    echo "   ERROR: client/package.json not found"
    exit 1
fi

echo ""
echo "=== Diagnostic Complete ==="
echo ""
echo "Next steps:"
echo "1. Make sure MongoDB is running"
echo "2. Check that server/.env has correct values"
echo "3. Run 'npm run dev' from the root directory to start both servers"