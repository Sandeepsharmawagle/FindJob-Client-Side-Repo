# Local Development & Deployment Guide

## Overview
This guide explains how to run the Job Application Portal website locally on your development machine. This setup is ideal for development, testing, and demonstration purposes.

## Prerequisites
- Node.js (v14 or higher) and npm installed
- MongoDB installed locally or access to MongoDB Atlas (see [MongoDB Setup Guide](MONGODB_SETUP.md))
- Git (optional, for version control)

## Local Setup Instructions

### 1. Database Setup

For detailed MongoDB installation instructions, please refer to our [MongoDB Setup Guide](MONGODB_SETUP.md).

#### Option A: Local MongoDB Installation
1. **Install MongoDB**:
   - Windows: Download from https://www.mongodb.com/try/download/community
   - macOS: `brew install mongodb-community`
   - Ubuntu: Follow official MongoDB installation guide

2. **Start MongoDB service**:
   - Windows: MongoDB service starts automatically
   - macOS: `brew services start mongodb-community`
   - Ubuntu: `sudo systemctl start mongod`

#### Option B: MongoDB Atlas (Cloud)
1. Create a free account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster
3. Add a database user
4. Add IP whitelist (0.0.0.0/0 for development)
5. Get the connection string

### 2. Backend Setup (server/)

1. **Navigate to the server directory**:
   ```bash
   cd server
   ```

2. **Install backend dependencies**:
   ```bash
   npm install
   ```

3. **Create environment variables file**:
   Create a `.env` file in the `server` directory with the following content:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/jobportal
   JWT_SECRET=your_local_jwt_secret_here_make_it_secure
   FRONTEND_URL=http://localhost:3000
   ```

   If using MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/jobportal
   ```

4. **Start the backend server**:
   ```bash
   npm run dev
   ```

   The backend server will start on `http://localhost:5000`

### 3. Frontend Setup (client/)

1. **Navigate to the client directory**:
   ```bash
   cd client
   ```

2. **Install frontend dependencies**:
   ```bash
   npm install
   ```

3. **Create environment variables file** (optional):
   Create a `.env` file in the `client` directory:
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. **Start the frontend development server**:
   ```bash
   npm start
   ```

   The frontend will start on `http://localhost:3000`

### 4. Access the Application

1. **Frontend**: Open your browser and go to `http://localhost:3000`
2. **Backend API**: Access API endpoints at `http://localhost:5000/api`

## Running Both Servers Concurrently

To run both frontend and backend servers simultaneously:

1. **From the root directory, install concurrently**:
   ```bash
   npm install concurrently --save-dev
   ```

2. **Add scripts to root package.json**:
   ```json
   {
     "scripts": {
       "dev": "concurrently \"npm run server\" \"npm run client\"",
       "server": "cd server && npm run dev",
       "client": "cd client && npm start"
     }
   }
   ```

3. **Run both servers**:
   ```bash
   npm run dev
   ```

## Testing the Application

### 1. User Registration and Authentication
1. Navigate to `http://localhost:3000/register`
2. Register as different user types:
   - Applicant
   - Employer
   - Admin (use "admin" as role for first admin user)
3. Login with registered credentials

### 2. Job Management
1. As an employer, create job listings
2. As an applicant, browse and apply for jobs
3. As an admin, manage users and jobs

### 3. Application Tracking
1. Applicants can view their application status
2. Employers can review applications
3. Admins can update application statuses

## Common Development Tasks

### 1. Resetting the Database
To start with a clean database:
1. Stop the backend server
2. Delete the MongoDB database:
   ```bash
   mongosh
   use jobportal
   db.dropDatabase()
   exit
   ```
3. Restart the backend server

### 2. Testing API Endpoints
Use tools like Postman or curl to test API endpoints:
```bash
# Test job listings
curl http://localhost:5000/api/jobs

# Test user registration
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123","role":"applicant"}'
```

### 3. File Upload Testing
1. Apply for a job using the frontend
2. Upload a PDF or Word document as resume
3. Check the `server/uploads` directory for uploaded files

## Troubleshooting Local Development

### Common Issues and Solutions

1. **Port Conflicts**:
   - Change backend port in `.env` file
   - Change frontend port by setting `PORT` environment variable

2. **MongoDB Connection Issues**:
   - Verify MongoDB is running
   - Check MONGODB_URI in `.env` file
   - Ensure IP whitelisting for MongoDB Atlas

3. **CORS Errors**:
   - Verify FRONTEND_URL in backend `.env` file
   - Ensure it matches the frontend URL

4. **Dependency Issues**:
   - Delete `node_modules` folders and `package-lock.json` files
   - Run `npm install` in both `server` and `client` directories

5. **File Upload Issues**:
   - Check `server/uploads` directory permissions
   - Verify file size limits in application code

### Debugging Tips

1. **Check Server Logs**:
   - Backend logs will show in the terminal where you started the server
   - Look for error messages and stack traces

2. **Check Browser Console**:
   - Frontend errors will appear in browser developer tools
   - Network tab shows API request/response details

3. **Database Inspection**:
   - Use MongoDB Compass or mongosh to inspect database contents
   - Verify collections are created correctly

## Development Best Practices

### 1. Environment Variables
- Never commit `.env` files to version control
- Use `.env.example` to document required variables
- Keep sensitive information secure

### 2. Code Organization
- Follow the existing directory structure
- Maintain separation of concerns
- Use consistent naming conventions

### 3. Testing
- Test all user roles and permissions
- Verify file upload functionality
- Check error handling and edge cases

### 4. Security
- Use strong JWT secrets in development
- Validate all user inputs
- Implement proper error handling

## Performance Monitoring

### 1. Response Times
- Monitor API response times in browser network tab
- Check for slow database queries

### 2. Resource Usage
- Monitor CPU and memory usage
- Check for memory leaks in long-running processes

### 3. Database Performance
- Use MongoDB indexes for frequently queried fields
- Monitor query performance with MongoDB tools

## Extending the Application

### 1. Adding New Features
1. Create new routes in the appropriate route file
2. Implement controller logic
3. Add necessary models
4. Update frontend components

### 2. Modifying Existing Features
1. Identify the relevant files (routes, controllers, models, components)
2. Make incremental changes
3. Test thoroughly

### 3. Adding User Roles
1. Update User model with new role
2. Modify authorization middleware
3. Create role-specific routes/controllers
4. Update frontend with role-specific UI

## Backup and Recovery

### 1. Database Backup
```bash
# Backup local MongoDB
mongodump --db jobportal --out ./backup/

# Restore local MongoDB
mongorestore --db jobportal ./backup/jobportal/
```

### 2. Code Backup
- Use Git for version control
- Regularly commit changes
- Push to remote repository

## Next Steps

After successfully running the application locally, you can:

1. **Customize the UI**:
   - Modify Tailwind CSS classes
   - Add new components
   - Implement additional animations

2. **Enhance Functionality**:
   - Add email notifications
   - Implement real-time updates
   - Add advanced search filters

3. **Prepare for Production Deployment**:
   - Follow the deployment guide for production hosting
   - Optimize performance
   - Implement monitoring

This local development setup provides a complete environment for building, testing, and extending the Job Application Portal.