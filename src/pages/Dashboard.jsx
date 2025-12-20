import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import TeacherDashboard from './TeacherDashboard';
import StudentDashboard from './StudentDashboard';
import ParentDashboard from './ParentDashboard';

const Dashboard = () => {
    const { user } = useAuth();

    if (user?.role === 'student') {
        return <StudentDashboard />;
    } else if (user?.role === 'parent') {
        return <ParentDashboard />;
    } else {
        return <TeacherDashboard />;
    }
};

export default Dashboard;
