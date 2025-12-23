# Virtual Classroom - Backend Setup Guide

## Overview
Complete backend implementation for the Virtual Classroom application with support for:
- User Authentication (Students, Teachers, Parents)
- Materials Management
- Assignments
- Live Classes
- Attendance Tracking
- Progress Analytics

## Tech Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT
- **Password Hashing**: bcryptjs

## Prerequisites
- Node.js (v14 or higher)
- MongoDB installed locally or MongoDB Atlas account
- npm or yarn

## Installation

### 1. Install Backend Dependencies
```bash
cd server
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the `server` directory:

```env
MONGODB_URI=mongodb://localhost:27017/virtual-classroom
JWT_SECRET=your_jwt_secret_key_change_in_production
PORT=5000
NODE_ENV=development
```

**For MongoDB Atlas**:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/virtual-classroom
JWT_SECRET=your_jwt_secret_key_change_in_production
PORT=5000
NODE_ENV=development
```

### 3. Install MongoDB (if running locally)

**Windows**:
- Download from https://www.mongodb.com/try/download/community
- Follow the installer
- MongoDB runs on `localhost:27017` by default

**Mac**:
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux (Ubuntu)**:
```bash
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | tee /etc/apt/sources.list.d/mongodb-org-6.0.list
apt-get update
apt-get install -y mongodb-org
systemctl start mongod
```

## Running the Server

### Development Mode (with auto-reload)
```bash
cd server
npm run dev
```

### Production Mode
```bash
cd server
npm start
```

Server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires token)
- `POST /api/auth/logout` - Logout user

### Materials
- `GET /api/materials` - Get all materials
- `GET /api/materials/:id` - Get material by ID
- `POST /api/materials` - Create material (teacher only)
- `PUT /api/materials/:id` - Update material (teacher only)
- `DELETE /api/materials/:id` - Delete material (teacher only)

### Assignments
- `GET /api/assignments` - Get all assignments
- `GET /api/assignments/:id` - Get assignment by ID
- `POST /api/assignments` - Create assignment (teacher only)
- `POST /api/assignments/:id/submit` - Submit assignment (student)
- `POST /api/assignments/:id/grade` - Grade assignment (teacher)
- `PUT /api/assignments/:id` - Update assignment (teacher)
- `DELETE /api/assignments/:id` - Delete assignment (teacher)

### Live Classes
- `GET /api/live-classes` - Get all live classes
- `GET /api/live-classes/:id` - Get live class by ID
- `POST /api/live-classes` - Create live class (teacher only)
- `POST /api/live-classes/:id/join` - Join live class
- `POST /api/live-classes/:id/leave` - Leave live class
- `PUT /api/live-classes/:id` - Update live class (teacher)
- `DELETE /api/live-classes/:id` - Delete live class (teacher)

### Attendance
- `GET /api/attendance` - Get attendance records
- `GET /api/attendance/by-date` - Get attendance by date
- `GET /api/attendance/stats` - Get attendance statistics
- `POST /api/attendance` - Mark attendance (teacher)
- `PUT /api/attendance/:id` - Update attendance record (teacher)

### Progress
- `GET /api/progress` - Get student progress
- `GET /api/progress/:id` - Get progress by ID
- `POST /api/progress` - Create progress record
- `PUT /api/progress/:id` - Update progress
- `POST /api/progress/:id/assessment-score` - Add assessment score
- `POST /api/progress/:id/mark-complete` - Mark material as complete

### Students
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get student by ID
- `PUT /api/students/profile` - Update student profile
- `GET /api/students/:id/classes` - Get student's enrolled classes

### Teachers
- `GET /api/teachers` - Get all teachers
- `GET /api/teachers/:id` - Get teacher by ID
- `PUT /api/teachers/profile` - Update teacher profile
- `GET /api/teachers/:id/classes` - Get teacher's classes

### Dashboard
- `GET /api/dashboard/student-dashboard` - Get student dashboard data
- `GET /api/dashboard/teacher-dashboard` - Get teacher dashboard data
- `GET /api/dashboard/parent-dashboard` - Get parent dashboard data

## Database Models

### User Schema
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: 'student' | 'teacher' | 'parent',
  avatar: String,
  phone: String,
  bio: String,
  department: String,
  qualifications: [String],
  subjects: [String],
  isActive: Boolean,
  linkedStudent: ObjectId (for parents),
  createdAt: Date,
  updatedAt: Date
}
```

### Material Schema
```javascript
{
  title: String,
  description: String,
  subject: String,
  fileUrl: String,
  fileType: 'pdf' | 'ppt' | 'pptx' | 'doc' | 'docx' | 'video',
  uploadedBy: ObjectId (User),
  class: String,
  tags: [String],
  aiSummary: String,
  chapters: [{title, startPage, summary}],
  quizzes: [ObjectId],
  flashcards: [ObjectId],
  createdAt: Date,
  updatedAt: Date
}
```

### Assignment Schema
```javascript
{
  title: String,
  description: String,
  subject: String,
  class: String,
  createdBy: ObjectId (User),
  dueDate: Date,
  instructions: String,
  aiHelpAvailable: Boolean,
  submissions: [{
    studentId: ObjectId,
    studentName: String,
    submittedAt: Date,
    fileUrl: String,
    grade: Number,
    feedback: String,
    status: 'pending' | 'submitted' | 'graded'
  }],
  createdAt: Date,
  updatedAt: Date
}
```

## Authentication

### Login Request
```json
{
  "email": "student@example.com",
  "password": "password123"
}
```

### Login Response
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "userId",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student"
  }
}
```

### Using Token in Requests
Include the token in the Authorization header:
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Testing with Postman/cURL

### Sign Up
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "student"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Create Material
```bash
curl -X POST http://localhost:5000/api/materials \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "Physics Basics",
    "description": "Introduction to Physics",
    "subject": "Physics",
    "class": "Grade 10",
    "fileUrl": "https://example.com/physics.pdf",
    "fileType": "pdf"
  }'
```

## Project Structure

```
server/
├── config/
│   └── db.js              # MongoDB connection
├── controllers/
│   ├── authController.js  # Authentication logic
│   ├── materialController.js
│   ├── assignmentController.js
│   ├── liveClassController.js
│   ├── attendanceController.js
│   ├── progressController.js
│   ├── studentController.js
│   └── teacherController.js
├── middleware/
│   ├── authMiddleware.js  # JWT verification
│   └── roleMiddleware.js  # Role-based access control
├── models/
│   ├── User.js
│   ├── Material.js
│   ├── Assignment.js
│   ├── LiveClass.js
│   ├── Attendance.js
│   └── Progress.js
├── routes/
│   ├── authRoutes.js
│   ├── materialRoutes.js
│   ├── assignmentRoutes.js
│   ├── liveClassRoutes.js
│   ├── attendanceRoutes.js
│   ├── progressRoutes.js
│   ├── studentRoutes.js
│   ├── teacherRoutes.js
│   └── dashboardRoutes.js
├── .env                   # Environment variables
├── server.js              # Main server file
└── package.json
```

## Common Issues

### MongoDB Connection Error
- Ensure MongoDB is running
- Check `MONGODB_URI` in `.env`
- Verify credentials for MongoDB Atlas

### Port Already in Use
```bash
# Find process using port 5000
lsof -i :5000
# Kill process
kill -9 <PID>
```

### JWT Token Invalid
- Ensure token is passed in Authorization header
- Check token expiration (7 days)
- Verify JWT_SECRET matches

## Frontend Configuration

Update the frontend API base URL in network requests to match your backend:
```javascript
const API_URL = 'http://localhost:5000/api';
```

## Deployment

### Using Heroku
```bash
heroku create your-app-name
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_jwt_secret
git push heroku main
```

### Using AWS, Azure, or GCP
Follow provider-specific guides for Node.js deployment.

## Support & Documentation

For more information, refer to:
- Express.js: https://expressjs.com
- MongoDB: https://docs.mongodb.com
- JWT: https://jwt.io
- Mongoose: https://mongoosejs.com
