import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import LandingPage from './pages/LandingPage'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Courses from './pages/Courses'
import Assignments from './pages/Assignments'
import Signup from './pages/Signup'
import ContentUpload from './pages/ContentUpload'
import CourseViewer from './pages/CourseViewer'
import AssessmentBuilder from './pages/AssessmentBuilder'
import LiveClass from './pages/LiveClass'
import LiveClasses from './pages/LiveClasses'
import TeacherAssignments from './pages/TeacherAssignments'
import Assessments from './pages/Assessments'
import AssessmentTaker from './pages/AssessmentTaker'
import Attendance from './pages/Attendance'
import Progress from './pages/Progress'
import Settings from './pages/Settings'
import HelpCenter from './pages/HelpCenter'
import DashboardLayout from './components/DashboardLayout'
import './App.css'

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected Dashboard Routes */}
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/live-classes" element={<LiveClasses />} />
            <Route path="/live-class" element={<LiveClass />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/course/:id" element={<CourseViewer />} />
            <Route path="/assignments" element={<Assignments />} />
            <Route path="/assignments-manage" element={<TeacherAssignments />} />
            <Route path="/assessments" element={<Assessments />} />
            <Route path="/assessment/:id" element={<AssessmentTaker />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/content-upload" element={<ContentUpload />} />
            <Route path="/assessment-builder" element={<AssessmentBuilder />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/help" element={<HelpCenter />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
