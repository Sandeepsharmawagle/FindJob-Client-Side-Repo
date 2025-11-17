# Deployment Guide

## Overview
This guide explains how to deploy the Job Application Portal website to production environments using traditional hosting services. The website consists of two main parts:
1. **Frontend** - React website
2. **Backend** - Node.js/Express API server

## Prerequisites
- Node.js (v14 or higher) and npm installed
- MongoDB database (local or cloud like MongoDB Atlas)
- Accounts on deployment platforms (Vercel/Netlify for frontend, Heroku/Render for backend)

## Backend Deployment

### Option 1: Deploy to Heroku

1. **Prepare for Heroku deployment**:
   ```bash
   cd server
   ```

2. **Login to Heroku** (if not already):
   ```bash
   heroku login
   ```

3. **Create a Heroku app**:
   ```bash
   heroku create your-job-portal-backend
   ```

4. **Set environment variables**:
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set JWT_SECRET=your_very_secure_jwt_secret_here
   heroku config:set MONGODB_URI=your_mongodb_atlas_connection_string
   heroku config:set FRONTEND_URL=https://your-job-portal-frontend.vercel.app
   ```

5. **Deploy**:
   ```bash
   git add .
   git commit -m "Prepare for Heroku deployment"
   git push heroku main
   ```

### Option 2: Deploy to Render

1. **Sign up at render.com**
2. **Create a new Web Service**
3. **Connect your GitHub repository**
4. **Set the following build command**:
   ```
   npm install
   ```
5. **Set the start command**:
   ```
   npm start
   ```
6. **Add environment variables** in the Render dashboard:
   - NODE_ENV: production
   - JWT_SECRET: your_very_secure_jwt_secret_here
   - MONGODB_URI: your_mongodb_atlas_connection_string
   - FRONTEND_URL: https://your-job-portal-frontend.vercel.app

### Option 3: Deploy to DigitalOcean App Platform

1. **Sign up at digitalocean.com**
2. **Create a new App**
3. **Connect your GitHub repository**
4. **Set the following build command**:
   ```
   npm install
   ```
5. **Set the run command**:
   ```
   npm start
   ```
6. **Add environment variables** in the DigitalOcean dashboard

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

3. **Login to Vercel**:
   ```bash
   vercel login
   ```

4. **Deploy**:
   ```bash
   vercel --prod
   ```

5. **Configure environment variables** in the Vercel dashboard if needed:
   - REACT_APP_API_URL: https://your-backend-url.com/api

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

### Option 3: Deploy to GitHub Pages

1. **Install gh-pages**:
   ```bash
   cd client
   npm install gh-pages --save-dev
   ```

2. **Add deployment scripts to package.json**:
   ```json
   {
     "homepage": "https://your-username.github.io/your-repo-name",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d build"
     }
   }
   ```

3. **Deploy**:
   ```bash
   npm run deploy
   ```

## Database Setup

### MongoDB Atlas (Recommended for Production)

1. **Create a MongoDB Atlas account** at https://www.mongodb.com/cloud/atlas
2. **Create a new cluster** (Free tier available)
3. **Add database user** with read/write permissions
4. **Add IP whitelist**:
   - For testing: Add `0.0.0.0/0` (allows all IPs)
   - For production: Add specific IP addresses
5. **Get connection string**:
   - Click "Connect" button
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your user's password
   - Example: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/jobportal`

## Environment Variables

### Backend (.env)
Create a `.env` file in the `server` directory:
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string_here
JWT_SECRET=your_very_secure_jwt_secret_here_(at_least_32_characters)
FRONTEND_URL=https://your-deployed-frontend.com
```

### Frontend (.env)
Create a `.env` file in the `client` directory:
```env
REACT_APP_API_URL=https://your-deployed-backend.com/api
```

## HTTPS Configuration

All recommended deployment platforms (Vercel, Netlify, Heroku, Render) automatically provide HTTPS for deployed applications. For custom domains:

1. **Vercel**: Add domain in project settings
2. **Netlify**: Add domain in site settings
3. **Heroku**: Add custom domain in settings and configure DNS
4. **Render**: Add custom domain in settings

## Post-Deployment Steps

1. **Verify API endpoints** are accessible:
   - Visit `https://your-backend-url.com/api/jobs` to see job listings
   - Test authentication endpoints

2. **Test user registration and login**:
   - Register a new user
   - Login with the new credentials
   - Verify JWT cookie is set

3. **Ensure file uploads work**:
   - Test resume upload functionality
   - Check that files are stored in the uploads directory

4. **Verify CORS settings**:
   - Ensure frontend can communicate with backend
   - Check browser console for CORS errors

5. **Test all user roles**:
   - Register as applicant, employer, and admin
   - Test role-specific functionality

## Scaling Considerations

1. **Database**: 
   - Use MongoDB Atlas for production-grade database
   - Enable auto-scaling based on usage

2. **File Storage**: 
   - Consider using cloud storage (AWS S3, Cloudinary) instead of local uploads for production
   - Local uploads are fine for small applications

3. **Caching**: 
   - Implement Redis for session caching in high-traffic applications

4. **Load Balancing**: 
   - Use platform-provided load balancing (Heroku, Render, DigitalOcean)

5. **Monitoring**: 
   - Set up logging and error tracking (Sentry, LogRocket)

## Troubleshooting

### Common Issues

1. **CORS errors**: 
   - Ensure FRONTEND_URL in backend environment variables matches your deployed frontend URL
   - Check that the protocol (http/https) is correct

2. **Database connection**: 
   - Verify MONGODB_URI is correct
   - Check IP whitelisting in MongoDB Atlas
   - Ensure database user credentials are correct

3. **Environment variables**: 
   - Double-check all required variables are set
   - Ensure no extra spaces or quotes in values

4. **File uploads**: 
   - Check file size limits in multer configuration
   - Verify write permissions for uploads directory

5. **Authentication issues**: 
   - Verify JWT_SECRET is set and consistent
   - Check that cookies are being sent with requests

### Logs and Monitoring

- **Heroku**: `heroku logs --tail -a your-app-name`
- **Render**: Check logs in the dashboard
- **Vercel**: Check deployments and logs in the dashboard
- **Netlify**: Check deploys and functions logs in the dashboard
- **DigitalOcean**: Check app logs in the dashboard

## Maintenance

1. **Regular database backups**:
   - MongoDB Atlas provides automated backups
   - For self-hosted MongoDB, implement backup strategy

2. **Monitor API usage and performance**:
   - Use platform-provided analytics
   - Implement application monitoring tools

3. **Update dependencies regularly**:
   - Watch for security vulnerabilities
   - Update packages with `npm audit fix`

4. **Renew SSL certificates**:
   - Platform-provided certificates auto-renew
   - For custom domains, ensure renewal process

5. **Monitor error logs and fix issues promptly**:
   - Set up error tracking services
   - Implement proper error handling in code

## Security Best Practices

1. **Use strong, unique passwords** for all services
2. **Rotate JWT secrets** periodically
3. **Implement rate limiting** to prevent abuse
4. **Use HTTPS** for all communications
5. **Validate and sanitize all user inputs**
6. **Keep dependencies up to date**
7. **Restrict database access** with proper IP whitelisting
8. **Use environment variables** for sensitive configuration

## Performance Optimization

1. **Enable gzip compression** on your server
2. **Use a CDN** for static assets
3. **Implement caching** for frequently accessed data
4. **Optimize database queries** with proper indexing
5. **Minimize bundle size** in React application
6. **Use lazy loading** for components
7. **Implement pagination** for large data sets

By following this deployment guide, you should be able to successfully deploy your Job Application Portal to production environments with proper security, performance, and scalability considerations.