# Virtual Classroom - Frontend Setup & Bug Fixes

## Overview
Complete frontend implementation with:
- Role-based dashboards (Student, Teacher, Parent)
- Material management
- Assignments
- Live classes
- Attendance tracking
- Progress analytics
- Settings & Help center

## Tech Stack
- **Framework**: React 19
- **Build Tool**: Vite
- **Routing**: React Router v7
- **UI Components**: shadcn/ui with Radix UI
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Frontend Issues Fixed

### 1. **Import Issues**
- **Fixed**: Added missing `CheckCircle` import in Progress.jsx

### 2. **JSX Attribute Errors**
- **Fixed**: Changed HTML `class` attribute to React `className` in Login.jsx

### 3. **API Integration**
- **Updated**: Login and Signup pages now use real API calls to backend
- **Updated**: Added proper error handling and validation
- **Updated**: Token management with localStorage
- **Feature**: Logout functionality with dropdown menu in DashboardLayout

### 4. **Authentication Context**
- **Enhanced**: Added token persistence
- **Added**: `isAuthenticated` computed state
- **Fixed**: User session management

### 5. **Error Handling**
- **Added**: Form validation
- **Added**: Error messages display
- **Added**: API error handling
- **Feature**: Password confirmation validation in Signup

### 6. **User Experience Improvements**
- **Added**: Dropdown menu for user profile
- **Added**: Logout button
- **Feature**: Loading states in auth forms
- **Feature**: Real-time password validation

## Installation & Setup

### 1. Install Frontend Dependencies
```bash
cd Virtual-Classroom
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

Server will run on `http://localhost:5173`

### 3. Build for Production
```bash
npm run build
npm run preview
```

## Environment Configuration

The frontend connects to the backend at `http://localhost:5000`. Update this in API calls if your backend runs on a different URL.

### API Configuration
Create/Update `src/config/api.js`:
```javascript
export const API_BASE_URL = 'http://localhost:5000/api';
export const API_TIMEOUT = 10000; // 10 seconds

export const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};
```

## Key Pages & Features

### 1. **Login Page** (`src/pages/Login.jsx`)
- Role selection (Student/Teacher/Parent)
- Email/password authentication
- Real API integration
- Error messages
- Password recovery link (UI only)

### 2. **Signup Page** (`src/pages/Signup.jsx`)
- Full name, email, password fields
- Password confirmation validation
- Role selection
- Validation messages
- Real API integration

### 3. **Dashboard** (`src/pages/Dashboard.jsx`)
- Role-based routing:
  - Students → StudentDashboard
  - Teachers → TeacherDashboard
  - Parents → ParentDashboard

### 4. **Materials** (`src/pages/Materials.jsx`)
- View uploaded materials
- Search functionality
- Upload new materials
- Material details view

### 5. **Assignments** (`src/pages/Assignments.jsx`)
- View assignments
- Filter by status
- Submit assignments
- AI help availability indicator

### 6. **Live Classes** (`src/pages/LiveClasses.jsx`)
- Schedule classes (teachers)
- Join classes (students)
- View past recordings
- Attendance tracking

### 7. **Attendance** (`src/pages/Attendance.jsx`)
- Track attendance
- Mark attendance (teachers)
- Hourly breakdown
- Statistics

### 8. **Progress** (`src/pages/Progress.jsx`)
- Performance analytics
- Subject-wise scores
- Recent grades
- Weak areas analysis

### 9. **Settings** (`src/pages/Settings.jsx`)
- Profile information
- Notifications preferences
- Security settings
- Appearance settings

## Component Structure

### UI Components (`src/components/ui/`)
- `button.jsx` - Reusable button
- `card.jsx` - Card layout
- `input.jsx` - Input field
- `label.jsx` - Form label
- `dialog.jsx` - Modal dialog
- `dropdown-menu.jsx` - Dropdown menu
- `select.jsx` - Select dropdown
- `switch.jsx` - Toggle switch
- `scroll-area.jsx` - Scrollable area
- `avatar.jsx` - Avatar component

### Layout Components (`src/components/`)
- `Navbar.jsx` - Landing page navbar
- `Sidebar.jsx` - Dashboard sidebar
- `DashboardLayout.jsx` - Dashboard wrapper with header

### Pages (`src/pages/`)
- `LandingPage.jsx` - Marketing homepage
- `Login.jsx` - User login
- `Signup.jsx` - User registration
- `Dashboard.jsx` - Dashboard router
- `StudentDashboard.jsx` - Student dashboard
- `TeacherDashboard.jsx` - Teacher dashboard
- `ParentDashboard.jsx` - Parent dashboard
- `Materials.jsx` - Materials library
- `Assignments.jsx` - Assignments list
- `LiveClasses.jsx` - Live sessions
- `Attendance.jsx` - Attendance records
- `Progress.jsx` - Performance analytics
- `Settings.jsx` - User settings
- `HelpCenter.jsx` - Help & support
- And more...

## Updated Features

### Authentication Flow
1. User signs up → API creates account → Token stored
2. User logs in → API verifies credentials → Token stored
3. Token sent with every authenticated request
4. User can logout → Token cleared → Redirected to login

### Protected Routes
Currently, all dashboard routes need manual protection. Add route guard:

```javascript
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;

  return children;
};

// Usage in App.jsx
<Route 
  element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>} 
>
  {/* Protected routes */}
</Route>
```

## API Integration Examples

### Making Authenticated Requests
```javascript
const fetchMaterials = async () => {
  const token = localStorage.getItem('token');
  const response = await fetch('http://localhost:5000/api/materials', {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });
  return response.json();
};
```

### Handling Errors
```javascript
const handleApiCall = async (url, options = {}) => {
  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};
```

## Testing the Application

### Test Accounts
Create these via signup or directly in MongoDB:

1. **Student Account**
   - Email: student@example.com
   - Password: password123
   - Role: student

2. **Teacher Account**
   - Email: teacher@example.com
   - Password: password123
   - Role: teacher

3. **Parent Account**
   - Email: parent@example.com
   - Password: password123
   - Role: parent

### Test Scenarios

#### Login Flow
1. Go to `/login`
2. Select role
3. Enter credentials
4. Click "Sign in"
5. Should redirect to `/dashboard`

#### Signup Flow
1. Go to `/signup`
2. Fill all fields
3. Select role
4. Confirm password
5. Click "Get Started"
6. Should redirect to `/dashboard`

#### Create Material (Teacher)
1. Login as teacher
2. Go to `/content-upload` or `/materials`
3. Upload PDF/Video
4. Verify upload in materials list

#### Submit Assignment (Student)
1. Login as student
2. Go to `/assignments`
3. Click on assignment
4. Upload submission
5. View status

## Development Tips

### Enable CORS
Backend already has CORS enabled. If issues persist:
```javascript
// server.js
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
```

### Debug Mode
Enable browser DevTools → Network tab to see API calls:
- Check request headers
- Verify token is sent
- Check response status codes

### Common Frontend Errors

#### "Token not found" in localStorage
- Clear localStorage: `localStorage.clear()`
- Log in again

#### 401 Unauthorized
- Token expired or invalid
- User needs to log in again

#### CORS Error
- Backend must be running
- Backend CORS must allow frontend URL

## Performance Optimization

### Code Splitting
```javascript
const Materials = React.lazy(() => import('./pages/Materials'));

// In Routes
<Suspense fallback={<Loading />}>
  <Route path="/materials" element={<Materials />} />
</Suspense>
```

### Image Optimization
- Use WebP format where possible
- Lazy load images with Intersection Observer
- Optimize images with tools like TinyPNG

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Troubleshooting

### Page shows "Loading..." indefinitely
- Check backend is running on port 5000
- Check browser console for errors
- Verify API URLs are correct

### Form submissions fail
- Open DevTools Network tab
- Check API response
- Verify backend is running
- Check request payload format

### Styles not loading
- Run `npm install` again
- Clear browser cache
- Rebuild: `npm run build`

## File Structure

```
Virtual-Classroom/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── DashboardLayout.jsx
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   └── ui/
│   ├── contexts/
│   │   └── AuthContext.jsx
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Materials.jsx
│   │   ├── Assignments.jsx
│   │   ├── LiveClasses.jsx
│   │   ├── Attendance.jsx
│   │   ├── Progress.jsx
│   │   ├── Settings.jsx
│   │   ├── HelpCenter.jsx
│   │   └── ... other pages
│   ├── lib/
│   │   └── utils.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Next Steps

1. **Backend Database Setup**
   - Install MongoDB
   - Run backend with `npm run dev`

2. **Frontend Development**
   - Run frontend with `npm run dev`
   - Test auth flows
   - Verify API integration

3. **Testing**
   - Test all user roles
   - Verify file uploads
   - Test real-time features

4. **Deployment**
   - Build frontend: `npm run build`
   - Deploy to Vercel, Netlify, or similar
   - Deploy backend to Heroku or similar

## Support

For issues or questions:
1. Check browser console for errors
2. Check backend logs
3. Review API documentation
4. Check component prop types
