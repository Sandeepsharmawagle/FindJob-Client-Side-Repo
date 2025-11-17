# Deployment Guide

## Overview
This guide explains how to deploy the Job Application Portal to production environments. The application consists of two main parts:
1. **Frontend** - React application
2. **Backend** - Node.js/Express API server

## Prerequisites
- Node.js and npm installed
- MongoDB database (local or cloud like MongoDB Atlas)
- Accounts on deployment platforms (Vercel/Netlify for frontend, Heroku/Render for backend)

## Backend Deployment

### Option 1: Deploy to Heroku

1. **Prepare for Heroku deployment**:
   ```bash
   cd server
   ```

2. **Create a Heroku app**:
   ```bash
   heroku create your-app-name
   ```

3. **Set environment variables**:
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set JWT_SECRET=your_secure_jwt_secret
   heroku config:set MONGODB_URI=your_mongodb_connection_string
   heroku config:set FRONTEND_URL=https://your-frontend-url.com
   ```

4. **Deploy**:
   ```bash
   git add .
   git commit -m "Prepare for Heroku deployment"
   git push heroku main
   ```

### Option 2: Deploy to Render

1. **Create a new Web Service on Render**
2. **Connect your repository**
3. **Set the following build command**:
   ```
   npm install
   ```
4. **Set the start command**:
   ```
   npm start
   ```
5. **Add environment variables** in the Render dashboard:
   - NODE_ENV: production
   - JWT_SECRET: your_secure_jwt_secret
   - MONGODB_URI: your_mongodb_connection_string
   - FRONTEND_URL: https://your-frontend-url.com

## Frontend Deployment

### Option 1: Deploy to Vercel

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Navigate to client directory**:
   ```bash
   cd client
   ```

3. **Deploy**:
   ```bash
   vercel --prod
   ```

4. **Configure environment variables** in the Vercel dashboard if needed.

### Option 2: Deploy to Netlify

1. **Build the React app**:
   ```bash
   cd client
   npm run build
   ```

2. **Deploy using Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod
   ```

3. **Or deploy manually**:
   - Drag and drop the `build` folder to Netlify
   - Or connect your Git repository to Netlify

## Environment Variables

### Backend (.env)
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
FRONTEND_URL=https://your-deployed-frontend.com
```

### Frontend (.env)
```env
REACT_APP_API_URL=https://your-deployed-backend.com/api
```

## Database Setup

### MongoDB Atlas
1. **Create a MongoDB Atlas account**
2. **Create a new cluster**
3. **Add database user**
4. **Add IP whitelist (0.0.0.0/0 for testing)**
5. **Get connection string and replace in MONGODB_URI**

## HTTPS Configuration

Both Vercel/Netlify and Heroku/Render automatically provide HTTPS for deployed applications. For custom domains:

1. **Vercel**: Add domain in project settings
2. **Netlify**: Add domain in site settings
3. **Heroku**: Add custom domain in settings and configure DNS
4. **Render**: Add custom domain in settings

## Post-Deployment Steps

1. **Verify API endpoints** are accessible
2. **Test user registration and login**
3. **Ensure file uploads work** (check multer configuration)
4. **Verify CORS settings** allow frontend to communicate with backend
5. **Test all user roles** (applicant, employer, admin)

## Scaling Considerations

1. **Database**: Use MongoDB Atlas for production-grade database
2. **File Storage**: Consider using cloud storage (AWS S3, Cloudinary) instead of local uploads
3. **Caching**: Implement Redis for session caching
4. **Load Balancing**: Use platform-provided load balancing (Heroku, Render)
5. **Monitoring**: Set up logging and error tracking (Sentry, LogRocket)

## Troubleshooting

### Common Issues

1. **CORS errors**: Ensure FRONTEND_URL matches your deployed frontend
2. **Database connection**: Verify MONGODB_URI and IP whitelisting
3. **Environment variables**: Double-check all required variables are set
4. **File uploads**: Check file size limits and storage permissions

### Logs and Monitoring

- **Heroku**: `heroku logs --tail`
- **Render**: Check logs in the dashboard
- **Vercel**: Check deployments and logs in the dashboard
- **Netlify**: Check deploys and functions logs in the dashboard

## Maintenance

1. **Regular database backups**
2. **Monitor API usage and performance**
3. **Update dependencies regularly**
4. **Renew SSL certificates if using custom domains**
5. **Monitor error logs and fix issues promptly**