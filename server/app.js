const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const path = require('path');
const connectDB = require('./config/db');

// Import routes
const authRoutes = require('./routes/authRoutes');
const jobRoutes = require('./routes/jobRoutes');
const applicationRoutes = require('./routes/applicationRoutes');
const adminRoutes = require('./routes/adminRoutes');
const employerRoutes = require('./routes/employerRoutes');

const app = express();

// Connect to database
connectDB();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // Add this for form data
app.use(cookieParser());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3001',
  credentials: true,
  optionsSuccessStatus: 200
}));

// Set up EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Serve static files from uploads directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/employer', employerRoutes);

// Web routes (EJS templates)
app.get('/', (req, res) => {
  res.render('index');
});

app.get('/auth/login', (req, res) => {
  res.render('login');
});

app.get('/auth/register', (req, res) => {
  res.render('register');
});

app.get('/jobs', async (req, res) => {
  try {
    // In a real implementation, you would fetch jobs from the database
    const jobs = []; // Placeholder
    res.render('jobs', { jobs });
  } catch (error) {
    res.status(500).render('500');
  }
});

app.get('/jobs/:id', async (req, res) => {
  try {
    // In a real implementation, you would fetch the job from the database
    const job = {}; // Placeholder
    res.render('job-details', { job });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).render('404');
    }
    res.status(500).render('500');
  }
});

app.get('/applications/apply/:jobId', (req, res) => {
  // In a real implementation, you would fetch the job details
  const job = {}; // Placeholder
  res.render('apply', { job });
});

app.get('/jobs/post', (req, res) => {
  res.render('post-job');
});

app.get('/dashboard', (req, res) => {
  // In a real implementation, you would fetch user data
  const user = {}; // Placeholder
  res.render('dashboard', { user });
});

// Error handling middleware
app.use((req, res, next) => {
  res.status(404).render('404');
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render('500');
});

module.exports = app;