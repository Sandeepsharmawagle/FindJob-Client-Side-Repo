# Job Application Portal Website - Startup Guide

## Overview
This guide provides step-by-step instructions to successfully start the Job Application Portal website without errors.

## Prerequisites Checklist

Before starting, ensure you have:

1. **Node.js** (v14 or higher) installed
2. **MongoDB** installed locally OR access to MongoDB Atlas
3. **Git** installed (optional, for version control)

## Step-by-Step Startup Process

### Step 1: Verify Installation

Run the diagnostic tool to check your environment:
```bash
# On Windows
diagnose.bat

# On macOS/Linux
./diagnose.sh

# Or using Node.js
node diagnose.js
```

### Step 2: Install Dependencies

If the diagnostic shows missing dependencies:

```bash
# Install root dependencies
npm install

# Install server dependencies
cd server
npm install
cd ..

# Install client dependencies
cd client
npm install
cd ..
```

### Step 3: Configure Environment Variables

#### Server Configuration (server/.env)
Create or verify the `server/.env` file with the following content:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/jobportal
JWT_SECRET=your_very_secure_secret_key_here_at_least_32_characters
FRONTEND_URL=http://localhost:3000
```

If using MongoDB Atlas, replace MONGODB_URI with your Atlas connection string:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/jobportal
```

#### Client Configuration (client/.env) - Optional
Create `client/.env` file:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### Step 4: Create Required Directories

```bash
# In server directory
cd server
mkdir uploads
cd ..
```

### Step 5: Start MongoDB

#### If using local MongoDB:
```bash
# Windows (if installed as service)
net start MongoDB

# macOS (with Homebrew)
brew services start mongodb-community

# Ubuntu/Debian
sudo systemctl start mongod
```

#### If using MongoDB Atlas:
Ensure your Atlas cluster is running and IP whitelist is configured.

### Step 6: Start the Website

#### Option 1: Start Both Servers (Recommended)
```bash
# From root directory
npm run dev
```

#### Option 2: Start Servers Separately

**Start Backend Server:**
```bash
cd server
npm run dev
```

**Start Frontend Server (in another terminal):**
```bash
cd client
npm start
```

## Common Error Solutions

### Error: "MongoError: failed to connect to server"
**Solution:**
1. Ensure MongoDB is running
2. Check MONGODB_URI in server/.env
3. Verify MongoDB installation

### Error: "Error: Cannot find module 'express'"
**Solution:**
1. Run `npm install` in the server directory
2. Check package.json for missing dependencies

### Error: "Error: listen EADDRINUSE: address already in use"
**Solution:**
1. Change PORT in server/.env to a different port (e.g., 5001)
2. Or kill the process using the port:
   ```bash
   # Windows
   netstat -ano | findstr :5000
   taskkill /PID <PID> /F
   
   # macOS/Linux
   lsof -i :5000
   kill -9 <PID>
   ```

### Error: "CORS Error" in browser
**Solution:**
1. Verify FRONTEND_URL in server/.env matches your frontend URL
2. Restart both servers after making changes

### Error: "ENOENT: no such file or directory, open 'uploads/...'"
**Solution:**
1. Create the uploads directory in the server folder:
   ```bash
   cd server
   mkdir uploads
   ```

## Verification Steps

After starting both servers:

1. **Backend API** should be accessible at `http://localhost:5000`
   - Test: `http://localhost:5000/api/jobs` should return job data or empty array

2. **Frontend** should be accessible at `http://localhost:3000`
   - You should see the Job Application Portal website

3. **No error messages** should appear in either terminal

## Testing User Flows

### 1. Applicant Registration
1. Navigate to `http://localhost:3000/register`
2. Register as an applicant
3. Login with your credentials

### 2. Employer Registration
1. Navigate to `http://localhost:3000/register`
2. Register as an employer
3. Login with your credentials

### 3. Job Posting (as Employer)
1. Login as employer
2. Navigate to employer dashboard
3. Create a new job posting

### 4. Job Application (as Applicant)
1. Login as applicant
2. Browse jobs
3. Apply for a job with resume upload

## Troubleshooting Checklist

If you encounter errors:

1. **Check all terminal outputs** for specific error messages
2. **Verify environment variables** in server/.env
3. **Ensure MongoDB is running** and accessible
4. **Confirm all dependencies are installed**
5. **Check that required directories exist** (uploads)
6. **Verify port availability**
7. **Review browser console** for frontend errors

## Clean Startup Process

If continuing to have issues, try this clean startup:

1. **Stop all running processes**
2. **Delete node_modules directories**:
   ```bash
   rm -rf server/node_modules client/node_modules
   ```
3. **Delete package-lock.json files**:
   ```bash
   rm server/package-lock.json client/package-lock.json
   ```
4. **Reinstall dependencies**:
   ```bash
   npm run install:all
   ```
5. **Verify .env files** are correctly configured
6. **Start servers**:
   ```bash
   npm run dev
   ```

## Support Information

If you continue to experience issues:

1. **Document the exact error message**
2. **Include your operating system and versions**:
   - Node.js: `node --version`
   - MongoDB: `mongod --version`
3. **List steps you've already tried**
4. **Check the troubleshooting guide**: [TROUBLESHOOTING.md](TROUBLESHOOTING.md)

## Success Confirmation

When the Job Application Portal website is running correctly, you should see:

1. **Backend terminal** showing:
   ```
   Server running on port 5000
   MongoDB Connected: localhost
   ```

2. **Frontend terminal** showing:
   ```
   Local: http://localhost:3000
   ```

3. **Browser** displaying the Job Application Portal website at `http://localhost:3000`

4. **No error messages** in either terminal or browser console

Follow this guide step by step to successfully start the Job Application Portal website without errors.