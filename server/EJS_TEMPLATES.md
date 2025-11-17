# EJS Templates for Job Application Portal

This document provides an overview of all EJS templates created for the server-side rendering of the Job Application Portal.

## Template Structure

All templates inherit from a common layout file (`layout.ejs`) which includes:
- Tailwind CSS CDN link
- Font Awesome icons
- Responsive header with navigation
- Main content area
- Footer

## Template Files

### 1. Layout Template
**File:** `views/layout.ejs`
**Purpose:** Base template for all pages
**Features:**
- Responsive design with Tailwind CSS
- Navigation bar with login/logout links
- Header, main content, and footer sections
- Dynamic title support

### 2. Homepage
**File:** `views/index.ejs`
**Purpose:** Main landing page
**Features:**
- Hero section with call-to-action buttons
- Features section highlighting platform benefits
- Responsive grid layout

### 3. Authentication Forms

#### Login Form
**File:** `views/login.ejs`
**Purpose:** User login page
**Features:**
- Email and password fields
- "Remember me" checkbox
- Forgot password link
- Sign up link for new users
- Error message display

#### Registration Form
**File:** `views/register.ejs`
**Purpose:** User registration page
**Features:**
- Full name, email, and password fields
- Role selection (applicant/employer)
- Terms and conditions agreement
- Sign in link for existing users
- Error message display

### 4. Job Management

#### Job Listings
**File:** `views/jobs.ejs`
**Purpose:** Display all available jobs
**Features:**
- Responsive grid of job cards
- Each card shows title, company, location, and salary
- "View Details" button for each job
- Empty state handling

#### Job Details
**File:** `views/job-details.ejs`
**Purpose:** Detailed view of a specific job
**Features:**
- Job title, company, location, and salary prominently displayed
- Detailed job description
- Requirements section (if available)
- Contextual action button (Apply Now/Login to Apply/Edit Job)
- Back to jobs link

#### Post Job Form
**File:** `views/post-job.ejs`
**Purpose:** Form for employers to post new jobs
**Features:**
- Fields for job title, company, location, salary
- Text areas for job description and requirements
- Form validation
- Success and error message display
- Cancel button

### 5. Application Forms

#### Job Application Form
**File:** `views/apply.ejs`
**Purpose:** Form for applicants to apply for jobs
**Features:**
- Resume upload field (PDF/Word)
- Cover letter text area
- Terms agreement checkbox
- Job details preview
- Success and error message display
- Cancel button

### 6. Dashboard

#### User Dashboard
**File:** `views/dashboard.ejs`
**Purpose:** Role-specific dashboard for logged-in users
**Features:**
- Role-based content (applicant, employer, admin)
- Statistics cards with key metrics
- Recent applications/jobs section
- Action links for key functions
- Responsive grid layout

### 7. Error Pages

#### 404 Error Page
**File:** `views/404.ejs`
**Purpose:** Page not found error
**Features:**
- Clear error message
- Link back to homepage
- Popular page links

#### 500 Error Page
**File:** `views/500.ejs`
**Purpose:** Server error page
**Features:**
- Clear error message
- Link back to homepage
- Support contact information

## Styling

All templates use:
- **Tailwind CSS** for responsive design and utility classes
- **Font Awesome** for icons
- **Custom CSS** in `public/styles.css` for additional styling and animations

## Key Features

1. **Responsive Design:** All templates are mobile-friendly
2. **Consistent Navigation:** Uniform header and footer across all pages
3. **Form Validation:** Client-side form validation with clear error messages
4. **Accessibility:** Proper semantic HTML and ARIA attributes
5. **Performance:** Optimized asset loading and minimal JavaScript
6. **Security:** CSRF protection considerations (would be implemented in actual routes)

## Usage

To render any template, use Express's `res.render()` method:

```javascript
// Example: Render login page with error message
res.render('login', { error: 'Invalid credentials' });

// Example: Render dashboard with user data
res.render('dashboard', { user: userData, applications: appData });
```