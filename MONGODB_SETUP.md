# MongoDB Local Setup Guide

## Overview
This guide explains how to install and set up MongoDB locally for the Job Application Portal. MongoDB is required to run the application locally.

## Installation Options

### Option 1: MongoDB Community Server (Recommended for Development)

#### Windows
1. Download MongoDB Community Server:
   - Visit https://www.mongodb.com/try/download/community
   - Select "Windows x64" from the platform dropdown
   - Download the MSI installer

2. Install MongoDB:
   - Run the downloaded MSI file
   - Choose "Complete" setup type
   - Select "Run service as Network Service user"
   - Choose default data directory (or customize if needed)
   - Complete the installation

3. Add MongoDB to System PATH (if not done automatically):
   - Open System Properties → Advanced → Environment Variables
   - Edit the PATH variable
   - Add MongoDB bin directory (usually `C:\Program Files\MongoDB\Server\[version]\bin`)

4. Verify Installation:
   ```bash
   mongod --version
   ```

#### macOS
1. Install using Homebrew (recommended):
   ```bash
   brew tap mongodb/brew
   brew install mongodb-community
   ```

2. Start MongoDB service:
   ```bash
   brew services start mongodb-community
   ```

3. Verify Installation:
   ```bash
   mongod --version
   ```

#### Ubuntu/Debian
1. Import the public key:
   ```bash
   wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
   ```

2. Create the list file:
   ```bash
   echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
   ```

3. Update package database:
   ```bash
   sudo apt-get update
   ```

4. Install MongoDB:
   ```bash
   sudo apt-get install -y mongodb-org
   ```

5. Start MongoDB:
   ```bash
   sudo systemctl start mongod
   ```

6. Verify Installation:
   ```bash
   mongod --version
   ```

### Option 2: MongoDB Atlas (Cloud Database - Easier Setup)

If you prefer not to install MongoDB locally, you can use MongoDB Atlas:

1. Create a free account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster (M0 free tier is sufficient for development)
3. Add a database user:
   - Go to Database Access in the left sidebar
   - Click "Add New Database User"
   - Create a user with read and write permissions
4. Add IP whitelist:
   - Go to Network Access in the left sidebar
   - Click "Add IP Address"
   - Add "0.0.0.0/0" for development (allows all IPs)
5. Get connection string:
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your user's password

## Starting MongoDB

### Windows
MongoDB should start automatically as a service. If not:
```bash
net start MongoDB
```

To stop:
```bash
net stop MongoDB
```

### macOS
Start MongoDB service:
```bash
brew services start mongodb-community
```

Stop MongoDB service:
```bash
brew services stop mongodb-community
```

### Ubuntu/Debian
Start MongoDB:
```bash
sudo systemctl start mongod
```

Stop MongoDB:
```bash
sudo systemctl stop mongod
```

Check status:
```bash
sudo systemctl status mongod
```

## Verifying MongoDB Connection

### Using MongoDB Shell
1. Start MongoDB shell:
   ```bash
   mongosh
   ```

2. Show databases:
   ```bash
   show dbs
   ```

3. Use jobportal database:
   ```bash
   use jobportal
   ```

4. Show collections:
   ```bash
   show collections
   ```

5. Exit:
   ```bash
   exit
   ```

## Troubleshooting

### Common Issues

1. **Service not starting**:
   - Check if port 27017 is already in use
   - Verify data directory permissions
   - Check MongoDB logs for errors

2. **Connection refused**:
   - Ensure MongoDB service is running
   - Check firewall settings
   - Verify MongoDB is listening on the correct port

3. **Permission errors**:
   - Ensure proper directory permissions for data directory
   - Run as administrator (Windows) or with sudo (Linux/macOS) if needed

4. **Port conflicts**:
   - Change MongoDB port in configuration file
   - Default port is 27017

### MongoDB Configuration

The default MongoDB configuration file locations:
- Windows: `C:\Program Files\MongoDB\Server\[version]\bin\mongod.cfg`
- macOS (Homebrew): `/usr/local/etc/mongod.conf`
- Ubuntu: `/etc/mongod.conf`

## Next Steps

After installing MongoDB, you can proceed with setting up the Job Application Portal:

1. Navigate to the server directory: `cd server`
2. Install dependencies: `npm install`
3. Create a `.env` file with MongoDB connection:
   ```env
   MONGODB_URI=mongodb://localhost:27017/jobportal
   ```
4. Start the backend server: `npm run dev`
5. In another terminal, navigate to client directory: `cd client`
6. Install dependencies: `npm install`
7. Start the frontend: `npm start`

For MongoDB Atlas, use your connection string instead:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/jobportal
```