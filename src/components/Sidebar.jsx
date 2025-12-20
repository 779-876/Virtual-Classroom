import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    BookOpen,
    FileText,
    GraduationCap,
    Users,
    Settings,
    LogOut,
    HelpCircle,
    TrendingUp,
    Video
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useAuth } from '../contexts/AuthContext';

const Sidebar = () => {
    const location = useLocation();
    const { user } = useAuth();
    const isStudent = user?.role === 'student';

    const teacherLinks = [
        { name: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" />, href: '/dashboard' },
        { name: 'Live Class', icon: <Video className="w-5 h-5" />, href: '/live-classes' },
        { name: 'Upload Content', icon: <BookOpen className="w-5 h-5" />, href: '/content-upload' },
        { name: 'Create Assessment', icon: <GraduationCap className="w-5 h-5" />, href: '/assessment-builder' },
        { name: 'Assignments', icon: <FileText className="w-5 h-5" />, href: '/assignments-manage' },
        { name: 'Attendance', icon: <Users className="w-5 h-5" />, href: '/attendance' },
    ];

    const studentLinks = [
        { name: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" />, href: '/dashboard' },
        { name: 'Live Class', icon: <Video className="w-5 h-5" />, href: '/live-classes' },
        { name: 'My Courses', icon: <BookOpen className="w-5 h-5" />, href: '/courses' },
        { name: 'Assignments', icon: <FileText className="w-5 h-5" />, href: '/assignments' },
        { name: 'Assessments', icon: <GraduationCap className="w-5 h-5" />, href: '/assessments' },
        { name: 'Attendance', icon: <Users className="w-5 h-5" />, href: '/attendance' },
        { name: 'Progress', icon: <TrendingUp className="w-5 h-5" />, href: '/progress' },
    ];

    const parentLinks = [
        { name: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" />, href: '/dashboard' },
        { name: 'Attendance', icon: <Users className="w-5 h-5" />, href: '/attendance' },
        { name: 'Progress', icon: <TrendingUp className="w-5 h-5" />, href: '/progress' },
        { name: 'Assignments', icon: <FileText className="w-5 h-5" />, href: '/assignments' },
    ];

    const links = user?.role === 'teacher' ? teacherLinks : user?.role === 'parent' ? parentLinks : studentLinks;

    return (
        <div className="hidden md:flex flex-col w-64 bg-card border-r border-border h-screen fixed left-0 top-0 z-30">
            <div className="p-6 flex items-center space-x-2 border-b border-border/50">
                <div className="bg-primary p-1.5 rounded-lg">
                    <BookOpen className="h-6 w-6 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-foreground tracking-tight">
                    Edu<span className="text-primary">Genius</span>
                </span>
            </div>

            <div className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4 px-2">
                    Menu
                </div>
                {links.map((link) => (
                    <Link
                        key={link.name}
                        to={link.href}
                        className={cn(
                            "flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200 group",
                            location.pathname === link.href
                                ? "bg-primary/10 text-primary font-medium"
                                : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                        )}
                    >
                        <span className={cn(
                            "transition-colors",
                            location.pathname === link.href ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                        )}>
                            {link.icon}
                        </span>
                        <span>{link.name}</span>
                    </Link>
                ))}

                <div className="pt-8">
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4 px-2">
                        Support
                    </div>
                    <Link
                        to="/settings"
                        className="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-secondary/50 hover:text-foreground transition-all duration-200"
                    >
                        <Settings className="w-5 h-5" />
                        <span>Settings</span>
                    </Link>
                    <Link
                        to="/help"
                        className="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-secondary/50 hover:text-foreground transition-all duration-200"
                    >
                        <HelpCircle className="w-5 h-5" />
                        <span>Help Center</span>
                    </Link>
                </div>
            </div>

            <div className="p-4 border-t border-border/50">
                <button className="flex items-center space-x-3 px-3 py-2.5 w-full rounded-lg text-destructive hover:bg-destructive/10 transition-all duration-200">
                    <LogOut className="w-5 h-5" />
                    <span>Logout</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
