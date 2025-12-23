# Virtual Classroom - Complete Setup Guide

An intelligent learning management system with AI-powered features for students, teachers, and parents.

## 🌟 Features

- **User Roles**: Student, Teacher, and Parent dashboards with role-based features
- **Materials Management**: Upload and organize learning materials (PDF, Videos, etc.)
- **Assignments**: Create, submit, and grade assignments with AI assistance
- **Live Classes**: Schedule and conduct live sessions with attendance tracking
- **Attendance Tracking**: Hourly attendance logs with statistics
- **Progress Analytics**: Detailed performance metrics and recommendations
- **AI Integration Ready**: Framework for AI-powered features like summaries, quizzes, and doubt resolution
- **Responsive Design**: Mobile-friendly interface with Tailwind CSS

## 🛠️ Tech Stack

### Frontend
- React 19
- Vite (Build tool)
- Tailwind CSS (Styling)
- Framer Motion (Animations)
- Lucide React (Icons)
- shadcn/ui (UI Components)

### Backend
- Node.js
- Express.js
- MongoDB
- JWT (Authentication)
- bcryptjs (Password hashing)

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or Atlas)
- Git

## 🚀 Quick Start

### 1. Clone and Setup

```bash
# Navigate to project root
cd Virtual-Classroom

# Install backend dependencies
cd server
npm install
cd ..

# Install frontend dependencies
npm install
```

### 2. Configure Backend

Create `server/.env`:
```env
MONGODB_URI=mongodb://localhost:27017/virtual-classroom
JWT_SECRET=your_jwt_secret_key_here
PORT=5000
NODE_ENV=development
```

For MongoDB Atlas:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/virtual-classroom
JWT_SECRET=your_jwt_secret_key_here
PORT=5000
NODE_ENV=development
```

### 3. Start MongoDB

**Local MongoDB**:
```bash
# Linux/Mac
mongod

# Windows - if installed as service
# MongoDB should start automatically
```

**MongoDB Atlas**: Skip this step if using cloud database

### 4. Run the Application

**Terminal 1 - Backend**:
```bash
cd server
npm run dev
# Backend running on http://localhost:5000
```

**Terminal 2 - Frontend**:
```bash
npm run dev
# Frontend running on http://localhost:5173
```

## 📚 Detailed Documentation

- **[Backend Setup](./BACKEND_SETUP.md)** - Complete API documentation and backend configuration
- **[Frontend Fixes](./FRONTEND_FIXES.md)** - UI components, pages, and issue resolution

## 🔐 Authentication

### Create Test Accounts

The system supports three user roles:

1. **Teacher Account**
   - Can create materials, assignments, and live classes
   - Can track student attendance and progress
   - Can grade assignments

2. **Student Account**
   - Can access materials and assignments
   - Can submit assignments
   - Can join live classes
   - Can track personal progress

3. **Parent Account**
   - Can view child's progress and attendance
   - Can view grades and feedback

### First Login

1. Go to http://localhost:5173
2. Click "Get Started" on landing page
3. Fill signup form:
   - Name
   - Email
   - Password
   - Select role
4. After signup, you'll be logged in automatically

### Test Credentials

After deployment, create test accounts:
- **Teacher**: teacher@example.com / password123
- **Student**: student@example.com / password123
- **Parent**: parent@example.com / password123

## 📁 Project Structure

```
Virtual-Classroom/
├── src/
│   ├── pages/             # Page components
│   │   ├── Dashboard.jsx  # Main dashboard
│   │   ├── Login.jsx      # Login page
│   │   ├── Signup.jsx     # Registration page
│   │   ├── Materials.jsx  # Materials library
│   │   ├── Assignments.jsx
│   │   ├── LiveClasses.jsx
│   │   ├── Attendance.jsx
│   │   ├── Progress.jsx
│   │   ├── Settings.jsx
│   │   └── ... more pages
│   ├── components/        # Reusable components
│   │   ├── DashboardLayout.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Navbar.jsx
│   │   └── ui/           # UI components
│   ├── contexts/          # Context API
│   │   └── AuthContext.jsx
│   ├── lib/
│   │   └── utils.js
│   ├── App.jsx
│   └── main.jsx
│
├── server/
│   ├── config/           # Database config
│   ├── models/           # MongoDB models
│   │   ├── User.js
│   │   ├── Material.js
│   │   ├── Assignment.js
│   │   ├── LiveClass.js
│   │   ├── Attendance.js
│   │   └── Progress.js
│   ├── controllers/      # Route handlers
│   ├── routes/           # API routes
│   ├── middleware/       # Auth & validation
│   ├── server.js         # Main server file
│   ├── package.json
│   └── .env
│
├── BACKEND_SETUP.md      # Backend documentation
├── FRONTEND_FIXES.md     # Frontend documentation
└── README.md             # This file
```

## 🔗 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Materials
- `GET /api/materials` - List materials
- `POST /api/materials` - Upload material (teacher)
- `GET /api/materials/:id` - Get material details
- `PUT /api/materials/:id` - Update material (teacher)
- `DELETE /api/materials/:id` - Delete material (teacher)

### Assignments
- `GET /api/assignments` - List assignments
- `POST /api/assignments` - Create assignment (teacher)
- `POST /api/assignments/:id/submit` - Submit assignment (student)
- `POST /api/assignments/:id/grade` - Grade assignment (teacher)

### Live Classes
- `GET /api/live-classes` - List live classes
- `POST /api/live-classes` - Create live class (teacher)
- `POST /api/live-classes/:id/join` - Join class
- `POST /api/live-classes/:id/leave` - Leave class

### Attendance
- `GET /api/attendance` - Get attendance records
- `POST /api/attendance` - Mark attendance (teacher)
- `GET /api/attendance/stats` - Get attendance stats

### Progress
- `GET /api/progress` - Get student progress
- `POST /api/progress/:id/assessment-score` - Add assessment
- `POST /api/progress/:id/mark-complete` - Mark material complete

See [BACKEND_SETUP.md](./BACKEND_SETUP.md) for full API documentation.

## 🧪 Testing

### Test User Flow

**As a Teacher**:
1. Login with teacher role
2. Go to Content Upload → Upload a material
3. Go to Assignments → Create assignment
4. Go to Live Classes → Schedule a class

**As a Student**:
1. Login with student role
2. Go to Materials → View uploaded materials
3. Go to Assignments → Submit assignment
4. Go to Live Classes → Join a class
5. Go to Progress → View your analytics

**As a Parent**:
1. Login with parent role
2. View child's progress and attendance

### Using Postman/cURL

Test APIs directly:
```bash
# Signup
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "student"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'

# Get Materials (with token)
curl -X GET http://localhost:5000/api/materials \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 🐛 Troubleshooting

### Backend Issues

**MongoDB Connection Failed**
```bash
# Ensure MongoDB is running
# Windows: Check MongoDB service
# Mac: brew services start mongodb-community
# Linux: systemctl start mongod

# Verify MONGODB_URI in .env
```

**Port 5000 Already in Use**
```bash
# Kill process on port 5000
lsof -i :5000
kill -9 <PID>

# Or use different port in .env
PORT=5001
```

**JWT Token Invalid**
- Clear localStorage: `localStorage.clear()`
- Log in again
- Check JWT_SECRET in backend .env

### Frontend Issues

**API Calls Failing**
1. Ensure backend is running on port 5000
2. Check browser console for error details
3. Verify CORS is enabled in backend
4. Check Authorization header in network tab

**Styles Not Loading**
```bash
# Rebuild frontend
npm run build
npm run preview

# Or clear and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

**Port 5173 Already in Use**
```bash
# Use different port
npm run dev -- --port 5174
```

## 📦 Building for Production

### Frontend
```bash
npm run build
# Creates dist/ folder

# Preview build
npm run preview
```

### Backend
```bash
cd server
npm run start
# Ensure NODE_ENV=production in .env
```

## 🚀 Deployment

### Deploy Frontend

**Vercel**:
```bash
npm install -g vercel
vercel
# Follow prompts
```

**Netlify**:
```bash
npm install -g netlify-cli
netlify deploy --prod --dir dist
```

### Deploy Backend

**Heroku**:
```bash
# Install Heroku CLI
# Login
heroku login

# Create app
heroku create your-app-name

# Set environment variables
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_secret

# Deploy
git push heroku main
```

**AWS/Azure/GCP**: Follow provider-specific Node.js deployment guides

## 📝 Future Enhancements

- [ ] AI-powered doubt resolution
- [ ] Automated assignment grading
- [ ] Content summarization
- [ ] Quiz generation
- [ ] Video conferencing integration
- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] Plagiarism detection
- [ ] Multi-language support
- [ ] Payment integration

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Support

For issues and questions:
1. Check [BACKEND_SETUP.md](./BACKEND_SETUP.md)
2. Check [FRONTEND_FIXES.md](./FRONTEND_FIXES.md)
3. Review API documentation
4. Check GitHub issues

## 🎯 Roadmap

**Phase 1** ✅
- User authentication & authorization
- Basic CRUD operations for materials and assignments
- Role-based dashboards

**Phase 2** (Next)
- AI integration for content analysis
- Real-time notifications
- Advanced search and filtering
- Mobile responsive improvements

**Phase 3** (Future)
- Video conferencing
- Plagiarism detection
- Advanced analytics
- Third-party integrations

---

**Happy Learning! 🎓**
