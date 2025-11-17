# Troubleshooting Guide for Job Application Portal Website

## Common Issues and Solutions

### 1. MongoDB Connection Errors

#### Error: "MongoDB connection error" or "Error: connect ECONNREFUSED"
**Cause**: MongoDB is not running or connection string is incorrect.

**Solutions**:
1. **Check if MongoDB is running**:
   - Windows: `net start MongoDB` or check Services
   - macOS: `brew services start mongodb-community`
   - Ubuntu: `sudo systemctl start mongod`

2. **Verify .env file in server directory**:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/jobportal
   JWT_SECRET=your_local_jwt_secret_here_make_it_secure
   FRONTEND_URL=http://localhost:3000
   ```

3. **For MongoDB Atlas**:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/jobportal
   ```

### 2. Port Already in Use Errors

#### Error: "Error: listen EADDRINUSE: address already in use :::5000"
**Cause**: Another process is already using port 5000.

**Solutions**:
1. **Change the port in .env file**:
   ```env
   PORT=5001
   ```

2. **Kill the process using port 5000**:
   - Windows: 
     ```bash
     netstat -ano | findstr :5000
     taskkill /PID <PID> /F
     ```
   - macOS/Linux:
     ```bash
     lsof -i :5000
     kill -9 <PID>
     ```

### 3. Module Not Found Errors

#### Error: "Error: Cannot find module 'express'" or similar
**Cause**: Dependencies not installed.

**Solutions**:
1. **Install dependencies in both directories**:
   ```bash
   # In server directory
   cd server
   npm install
   
   # In client directory
   cd client
   npm install
   ```

2. **If node_modules folders are corrupted**:
   ```bash
   # Delete node_modules and package-lock.json in both directories
   rm -rf node_modules package-lock.json
   
   # Reinstall dependencies
   npm install
   ```

### 4. CORS Errors

#### Error: "Access to fetch at 'http://localhost:5000/api/...' from origin 'http://localhost:3000' has been blocked by CORS policy"
**Cause**: Frontend URL not properly configured in backend.

**Solutions**:
1. **Check FRONTEND_URL in server/.env**:
   ```env
   FRONTEND_URL=http://localhost:3000
   ```

2. **Restart both servers after making changes**.

### 5. JWT Secret Errors

#### Error: "Not authorized, token failed" or authentication issues
**Cause**: JWT_SECRET not set or inconsistent.

**Solutions**:
1. **Set JWT_SECRET in server/.env**:
   ```env
   JWT_SECRET=your_very_secure_secret_key_here_at_least_32_characters
   ```

2. **Ensure the same secret is used for token generation and verification**.

### 6. File Upload Errors

#### Error: "ENOENT: no such file or directory, open 'uploads/...'"
**Cause**: Uploads directory doesn't exist or has permission issues.

**Solutions**:
1. **Create uploads directory**:
   ```bash
   # In server directory
   mkdir uploads
   ```

2. **Check directory permissions**:
   - Windows: Ensure your user has write permissions
   - macOS/Linux: `chmod 755 uploads`

### 7. Environment Variables Not Loading

#### Error: Process.env variables are undefined
**Cause**: dotenv not properly configured or .env file in wrong location.

**Solutions**:
1. **Ensure .env file is in server directory** (not root directory)
2. **Check that server.js has dotenv configuration**:
   ```javascript
   const dotenv = require('dotenv');
   dotenv.config();
   ```

### 8. Frontend Not Connecting to Backend

#### Error: Network errors or no data loading in browser
**Cause**: API URL not configured correctly in frontend.

**Solutions**:
1. **Create .env file in client directory**:
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

2. **Restart frontend development server**.

## Step-by-Step Troubleshooting Process

### 1. Verify MongoDB Installation and Running Status
```bash
# Check if MongoDB is installed
mongod --version

# Check if MongoDB is running
# Windows: Check Services or run:
net start | findstr MongoDB

# macOS: Check if service is running
brew services list | grep mongodb

# Ubuntu: Check service status
sudo systemctl status mongod
```

### 2. Check All Environment Variables
```bash
# In server directory
cat .env
```

Expected content:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/jobportal
JWT_SECRET=your_very_secure_secret_key_here
FRONTEND_URL=http://localhost:3000
```

### 3. Verify Directory Structure
```bash
# Should show:
ls -la
# job-application-portal/
# ├── client/
# ├── server/
# └── ... (documentation files)

# In server directory:
cd server
ls -la
# Should show:
# controllers/  models/  routes/  middleware/  config/  uploads/
# app.js  server.js  package.json  .env
```

### 4. Test Backend API Directly
```bash
# Test if backend server starts
cd server
npm run dev

# In another terminal, test API
curl http://localhost:5000/api/jobs
```

### 5. Test Frontend Build
```bash
# In client directory
cd client
npm start
```

## Detailed Error Diagnosis

### If Backend Server Won't Start

1. **Check error message in terminal**:
   - Note the exact error message and line number
   - Look for "Module not found", "Cannot resolve", "Unexpected token"

2. **Check package.json dependencies**:
   ```bash
   # In server directory
   cat package.json
   ```

3. **Reinstall dependencies if needed**:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

### If Frontend Won't Start

1. **Check error message in terminal**:
   - Note the exact error message
   - Look for missing modules or syntax errors

2. **Check package.json dependencies**:
   ```bash
   # In client directory
   cat package.json
   ```

3. **Reinstall dependencies if needed**:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

## Clean Installation Process

If you continue to have issues, try a clean installation:

1. **Delete the entire project directory**:
   ```bash
   cd ..
   rm -rf job-application-portal
   ```

2. **Re-clone or re-download the project**

3. **Install MongoDB** (if not already installed):
   - Follow instructions in MONGODB_SETUP.md

4. **Install dependencies**:
   ```bash
   # Install backend dependencies
   cd job-application-portal/server
   npm install
   
   # Install frontend dependencies
   cd ../client
   npm install
   ```

5. **Create environment files**:
   - Create server/.env with required variables
   - Create client/.env if needed

6. **Create uploads directory**:
   ```bash
   # In server directory
   mkdir uploads
   ```

7. **Start both servers**:
   ```bash
   # In root directory
   npm run dev
   ```

## Logging and Debugging

### Enable Detailed Logging

1. **Add console.log statements** in problematic files:
   ```javascript
   console.log('Debug point reached');
   console.log('Variable value:', variable);
   ```

2. **Check browser developer tools**:
   - Open F12 in browser
   - Check Console tab for errors
   - Check Network tab for failed requests

3. **Check server logs**:
   - Look at terminal output where server is running
   - Add logging to identify where errors occur

## Common Fixes Summary

| Issue | Solution |
|-------|----------|
| MongoDB connection failed | Start MongoDB service, check connection string |
| Port in use | Change PORT in .env or kill existing process |
| Module not found | Run npm install in correct directory |
| CORS errors | Check FRONTEND_URL in .env |
| Auth issues | Verify JWT_SECRET in .env |
| File upload errors | Create uploads directory, check permissions |
| Environment vars not loading | Ensure .env is in server directory |
| Frontend-backend connection | Set REACT_APP_API_URL in client/.env |

## Getting Additional Help

If you're still experiencing issues:

1. **Copy the exact error message**
2. **Include information about**:
   - Operating system
   - Node.js version (`node --version`)
   - MongoDB version (`mongod --version`)
   - Steps you've already tried

3. **Check the documentation files**:
   - LOCAL_DEVELOPMENT.md
   - MONGODB_SETUP.md
   - DEPLOYMENT_GUIDE.md

This troubleshooting guide should help you identify and resolve most common issues when running the Job Application Portal website locally.