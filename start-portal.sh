#!/bin/bash

echo "Starting Job Application Portal..."

# Start MongoDB (if installed locally)
echo "Starting MongoDB..."
if command -v mongod &> /dev/null; then
    mongod --version > /dev/null 2>&1
    if [ $? -eq 0 ]; then
        echo "MongoDB is installed"
        # Try to start MongoDB service (macOS with Homebrew)
        if command -v brew &> /dev/null; then
            brew services start mongodb-community > /dev/null 2>&1
            if [ $? -eq 0 ]; then
                echo "MongoDB service started"
            else
                echo "MongoDB may already be running or not installed as a service"
            fi
        fi
    else
        echo "MongoDB is not installed or not in PATH"
    fi
else
    echo "MongoDB is not installed"
fi

# Start backend server
echo ""
echo "Starting Backend Server..."
cd server
npm run dev &
cd ..

# Start frontend server
echo ""
echo "Starting Frontend Server..."
cd client
npm start &
cd ..

echo ""
echo "Job Application Portal startup initiated!"
echo "Frontend will be available at http://localhost:3000"
echo "Backend API will be available at http://localhost:5000"
echo ""
echo "Please wait for both servers to fully start..."