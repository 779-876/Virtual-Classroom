# 🚀 Virtual Classroom - Quick Reference Guide

## 📋 Quick Start Commands

### Backend Setup
```bash
# 1. Install dependencies
cd server
npm install

# 2. Create .env file with configuration
# Copy example from BACKEND_SETUP.md

# 3. Start MongoDB (if using local)
mongod

# 4. Run backend
npm run dev
```

### Frontend Setup
```bash
# 1. Install dependencies
npm install

# 2. Start frontend
npm run dev

# 3. Open http://localhost:5173 in browser
```

## 🔑 Default Endpoints

| Service | URL | Status |
|---------|-----|--------|
| Frontend | http://localhost:5173 | ✅ Running |
| Backend | http://localhost:5000 | ✅ Running |
| API Base | http://localhost:5000/api | ✅ Ready |
| MongoDB | localhost:27017 | ✅ Connected |

## 👤 User Roles & Permissions

### Student
- ✅ View materials
- ✅ Submit assignments
- ✅ Join live classes
- ✅ View own progress
- ✅ View attendance

### Teacher
- ✅ Create materials
- ✅ Create assignments
- ✅ Grade assignments
- ✅ Schedule live classes
- ✅ Mark attendance
- ✅ View student progress

### Parent
- ✅ View child's progress
- ✅ View attendance
- ✅ View grades
- ✅ View feedback

## 📚 Key API Routes

### Authentication
```
POST   /api/auth/signup      - Register
POST   /api/auth/login       - Login
GET    /api/auth/me          - Current user
POST   /api/auth/logout      - Logout
```

### Materials
```
GET    /api/materials        - List all
POST   /api/materials        - Create (teacher)
GET    /api/materials/:id    - Get one
PUT    /api/materials/:id    - Update (teacher)
DELETE /api/materials/:id    - Delete (teacher)
```

### Assignments
```
GET    /api/assignments              - List all
POST   /api/assignments              - Create (teacher)
GET    /api/assignments/:id          - Get one
POST   /api/assignments/:id/submit   - Submit (student)
POST   /api/assignments/:id/grade    - Grade (teacher)
```

### Live Classes
```
GET    /api/live-classes             - List all
POST   /api/live-classes             - Create (teacher)
GET    /api/live-classes/:id         - Get one
POST   /api/live-classes/:id/join    - Join
POST   /api/live-classes/:id/leave   - Leave
```

### Attendance
```
GET    /api/attendance               - List
POST   /api/attendance               - Mark (teacher)
GET    /api/attendance/by-date       - By date
GET    /api/attendance/stats         - Statistics
```

### Progress
```
GET    /api/progress                 - List
POST   /api/progress                 - Create
GET    /api/progress/:id             - Get one
PUT    /api/progress/:id             - Update
POST   /api/progress/:id/assessment-score - Add score
```

## 🔐 Request Headers

```javascript
// Without Authentication
{
  "Content-Type": "application/json"
}

// With Authentication
{
  "Content-Type": "application/json",
  "Authorization": "Bearer YOUR_JWT_TOKEN"
}
```

## 💾 Database Models

### User Schema
- name, email, password, role, avatar, phone, bio
- department, qualifications, subjects (for teachers)
- linkedStudent (for parents)

### Material Schema
- title, description, subject, fileUrl, fileType
- uploadedBy, class, tags, aiSummary
- chapters, quizzes, flashcards

### Assignment Schema
- title, description, subject, class, createdBy
- dueDate, instructions, aiHelpAvailable
- submissions array with student submissions

### LiveClass Schema
- title, description, subject, class, instructor
- scheduledDate, duration, meetingLink, status
- attendees array with join/leave times

### Attendance Schema
- student, class, subject, date, status
- checkInTime, checkOutTime, hourlyStatus
- markedBy (teacher)

### Progress Schema
- student, subject, class
- materialsCompleted, assignmentsSubmitted
- assessmentScores, averageScore
- attendancePercentage, strengths, weakAreas

## 🧪 Test API with cURL

### Signup
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@test.com",
    "password": "pass123",
    "role": "student"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@test.com",
    "password": "pass123"
  }'
```

### Get Materials (with token)
```bash
curl -X GET http://localhost:5000/api/materials \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## 📁 Project Structure (Key Files)

```
Virtual-Classroom/
├── server/
│   ├── config/db.js
│   ├── models/User.js
│   ├── controllers/authController.js
│   ├── routes/authRoutes.js
│   ├── middleware/authMiddleware.js
│   └── server.js
│
├── src/
│   ├── pages/Login.jsx
│   ├── pages/Dashboard.jsx
│   ├── contexts/AuthContext.jsx
│   ├── components/DashboardLayout.jsx
│   └── App.jsx
│
├── BACKEND_SETUP.md
├── FRONTEND_FIXES.md
└── PROJECT_SUMMARY.md
```

## ⚙️ Environment Variables

### Backend (.env)
```env
MONGODB_URI=mongodb://localhost:27017/virtual-classroom
JWT_SECRET=your_secret_key
PORT=5000
NODE_ENV=development
```

## 🐛 Common Issues & Solutions

### Backend won't start
```bash
# Check if port 5000 is in use
lsof -i :5000
# Kill process if needed
kill -9 <PID>
# Check MongoDB is running
mongod
```

### Frontend API errors
```bash
# Ensure backend is running
# Check http://localhost:5000 is accessible
# Check token in browser localStorage
localStorage.getItem('token')
```

### Database connection error
```bash
# For local MongoDB
mongod

# For MongoDB Atlas
# Verify connection string in .env
# Check network access in MongoDB Atlas
```

## 📊 Authentication Flow

```
User → Signup/Login → Backend validates → JWT Token created
Token → Stored in localStorage → Sent with requests
Request → Backend verifies token → Route handler executes
Response → Returns data or error
Logout → Token cleared from localStorage
```

## 🎯 Testing Checklist

- [ ] Backend starts without errors
- [ ] Frontend loads at http://localhost:5173
- [ ] Can signup with new account
- [ ] Can login with credentials
- [ ] Dashboard loads based on role
- [ ] Can view materials (student)
- [ ] Can create assignment (teacher)
- [ ] Can submit assignment (student)
- [ ] Can mark attendance (teacher)
- [ ] Can view progress (student)
- [ ] Can logout

## 📝 Useful Commands

```bash
# Backend
cd server && npm run dev      # Start in dev mode
npm run start                 # Start production
npm test                      # Run tests

# Frontend
npm run dev                   # Start dev server
npm run build                 # Build for production
npm run preview               # Preview production build

# Database
mongod                        # Start MongoDB
mongo                         # MongoDB shell
db.dropDatabase()            # Clear database
```

## 🔗 Documentation Files

- **BACKEND_SETUP.md** - Complete backend API documentation
- **FRONTEND_FIXES.md** - Frontend components and fixes
- **PROJECT_SUMMARY.md** - Project completion details
- **README_COMPLETE.md** - General project guide

## 📞 Need Help?

1. Check the documentation files above
2. Review error messages in console
3. Check browser DevTools Network tab
4. Verify environment variables
5. Ensure both backend and frontend are running

## ✅ What's Implemented

- ✅ Complete backend API (40+ endpoints)
- ✅ All models and controllers
- ✅ JWT authentication
- ✅ Role-based access control
- ✅ Frontend pages and components
- ✅ Error handling
- ✅ Token management
- ✅ Complete documentation

## 🚀 Next Phase

1. **AI Integration** - Add content summarization
2. **File Upload** - AWS S3 integration
3. **Real-time** - WebSocket notifications
4. **Video** - Jitsi or Agora integration
5. **Mobile** - React Native app

---

**Happy Coding! 🎓**
