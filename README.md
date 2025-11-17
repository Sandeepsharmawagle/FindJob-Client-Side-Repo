# Job Application Portal (MERN Stack)

A full-stack website for job seekers and employers with an admin panel for managing users, jobs, and applications. Features secure authentication, robust backend APIs, resume uploads, advanced search, interactive UI with animations, and responsive design.

## Project Structure

```
job-application-portal/
├── client/                       # React frontend
│   ├── public/
│   │   ├── index.html
│   │   └── ...
│   ├── src/
│   │   ├── assets/               # Images, icons, GSAP animations
│   │   ├── components/           # Reusable React components
│   │   ├── pages/                # Route-specific pages (Login, Register, Dashboard, etc.)
│   │   ├── context/              # React Context API for global state if used
│   │   ├── services/             # API calls using Axios
│   │   ├── styles/               # Tailwind CSS + custom styles
│   │   ├── App.jsx               # Main app component with routing
│   │   ├── index.js              # Entry point
│   │   └── hooks/                # Custom hooks if any
│   ├── tailwind.config.js        # Tailwind configuration
│   └── package.json              # Frontend dependencies
│
├── server/                         # Express backend
│   ├── config/
│   │   ├── db.js                   # MongoDB connection setup
│   │   ├── auth.js                 # JWT secret & middleware config
│   ├── models/                     # Mongoose schemas
│   │   ├── User.js
│   │   ├── Job.js
│   │   ├── Application.js
│   ├── routes/                     # API routes
│   │   ├── authRoutes.js
│   │   ├── jobRoutes.js
│   │   ├── applicationRoutes.js
│   │   ├── adminRoutes.js
│   ├── middleware/                 # Auth, error handling, etc.
│   │   ├── authMiddleware.js
│   │   ├── roleMiddleware.js
│   ├── uploads/                    # For resume uploads (configured with multer)
│   ├── utils/                      # Helper functions, email sender
│   ├── controllers/                # Logic for routes
│   │   ├── authController.js
│   │   ├── jobController.js
│   │   ├── applicationController.js
│   ├── app.js                      # Express app setup
│   ├── server.js                   # Entry point to start server
│   └── package.json                # Backend dependencies
│
└── README.md                       # Project overview & setup instructions
```

## Features

### Applicant Features
- Register/Login with secure JWT auth stored in HttpOnly cookies
- Browse jobs with filters and search (by location, category, etc.)
- Apply for jobs with resume upload handled by multer
- Track job application statuses in dashboard

### Employer Features
- Register/Login secured by JWT auth
- Create, update, delete job postings
- View applicants for their jobs and update application statuses

### Admin Features
- View all users (applicants and employers), update/delete accounts if needed
- Oversee all job listings, remove or edit inappropriate ones
- View all applications, update application statuses, send notifications (optional)
- Role management and access control enforcement

## Technology Stack

| Layer | Tools & Libraries |
|-------|-------------------|
| Frontend | React.js, Tailwind CSS, GSAP (animations), Axios, React Router |
| Backend | Node.js, Express, JWT, bcrypt, cookie-parser, multer, CORS |
| Database | MongoDB, Mongoose |
| Deployment | Vercel/Netlify (frontend), Heroku/Render (backend) |

## Setup Instructions

### Backend Setup
1. Navigate to the server directory: `cd server`
2. Install dependencies: `npm install`
3. Create a `.env` file based on `.env.example`
4. Run the development server: `npm run dev`

### Frontend Setup
1. Navigate to the client directory: `cd client`
2. Install dependencies: `npm install`
3. Run the development server: `npm start`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/profile` - Get user profile

### Jobs
- `GET /api/jobs` - List all jobs (supports search & filters)
- `GET /api/jobs/:id` - Get job by ID
- `POST /api/jobs` - Create job posting (Employer/Admin)
- `PUT /api/jobs/:id` - Update job posting (Employer/Admin)
- `DELETE /api/jobs/:id` - Delete job posting (Employer/Admin)

### Applications
- `POST /api/applications` - Apply for job (Applicant)
- `GET /api/applications` - Get user's applications (Applicant)
- `GET /api/employer/applications/:jobId` - Employer views applicants for job (Employer)
- `PUT /api/admin/applications/:id` - Update application status (Admin)

### Admin
- `GET /api/admin/users` - List all users (Admin)
- `PUT /api/admin/users/:id` - Update user (Admin)
- `DELETE /api/admin/users/:id` - Delete user (Admin)
- `GET /api/admin/jobs` - List all jobs (Admin)
- `GET /api/admin/applications` - List all applications (Admin)

### Employer
- `GET /api/employer/jobs` - Get employer's jobs (Employer)
- `GET /api/employer/applications` - Get applications for employer's jobs (Employer)

## Database Models

### User
```javascript
{
  name: String,
  email: { type: String, unique: true },
  password: String, // hashed with bcrypt
  role: { type: String, enum: ['applicant', 'employer', 'admin'], default: 'applicant' },
  createdAt: Date
}
```

### Job
```javascript
{
  title: String,
  description: String,
  company: String,
  location: String,
  salary: Number,
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: Date
}
```

### Application
```javascript
{
  jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job' },
  applicantId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  resumeUrl: String, // uploaded file path or cloud URL
  status: { type: String, enum: ['Applied', 'Interview', 'Rejected', 'Accepted'], default: 'Applied' },
  appliedAt: Date
}
```

## Security Features
- JWT stored in HttpOnly cookies with Secure and SameSite flags
- Passwords hashed with bcrypt before storage
- Input validation on server and client
- Role-based authorization for route access
- Resume uploads sanitized and validated
- Rate limiting and error handling in place

## Future Enhancements
- Email notifications for application status updates
- Real-time updates with WebSocket or polling
- Admin dashboard analytics: Users count, applications, job stats
- Multi-step application forms

## Deployment

For detailed deployment instructions, please refer to our [Deployment Guide](DEPLOYMENT_GUIDE.md).

### Local Development

For local development and testing, please refer to our [Local Development Guide](LOCAL_DEVELOPMENT.md).

If you encounter errors when running the website locally, please refer to our [Startup Guide](STARTUP_GUIDE.md) and [Troubleshooting Guide](TROUBLESHOOTING.md).

### Quick Deployment Options

#### Backend (API Server)
- **Heroku**: One-click deployment with environment variable configuration
- **Render**: Simple Git-based deployment with automatic builds
- **DigitalOcean App Platform**: Managed deployment with scaling options

#### Frontend (React App)
- **Vercel**: Optimized React deployment with automatic HTTPS
- **Netlify**: Simple drag-and-drop or Git-based deployment
- **GitHub Pages**: Free hosting for static React applications

### Environment Variables

Before deployment, make sure to configure all environment variables as specified in the deployment guide. These typically include:
- Database connection string (MongoDB Atlas recommended)
- JWT secret for authentication
- Frontend URL for CORS configuration
- Port configuration for the server