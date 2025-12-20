import React from 'react';
import { motion } from 'framer-motion';
import {
    Users,
    BookOpen,
    Clock,
    Calendar,
    TrendingUp,
    AlertCircle,
    CheckCircle,
    FileText
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';

const ParentDashboard = () => {
    const childStats = {
        name: "Alex Johnson",
        grade: "10th Grade",
        attendance: "92%",
        gpa: "3.8",
        assignmentsPending: 2
    };

    const recentActivity = [
        { type: 'grade', subject: 'Physics', title: 'Thermodynamics Quiz', score: '95/100', date: 'Today' },
        { type: 'attendance', subject: 'Calculus', status: 'Present', date: 'Yesterday' },
        { type: 'assignment', subject: 'History', title: 'WWII Essay', status: 'Submitted', date: 'Oct 20' }
    ];

    const upcomingDeadlines = [
        { subject: 'Chemistry', title: 'Lab Report', due: 'Tomorrow, 5 PM' },
        { subject: 'English', title: 'Reading Log', due: 'Friday, 9 AM' }
    ];

    return (
        <div className="space-y-8">
            {/* Welcome Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-foreground">Parent Dashboard</h1>
                    <p className="text-muted-foreground mt-1">Monitoring progress for <span className="font-semibold text-primary">{childStats.name}</span></p>
                </div>
                <Button variant="outline">View Full Report</Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="bg-primary/5 border-primary/20">
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="p-3 bg-primary/10 rounded-xl text-primary">
                            <TrendingUp className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Current GPA</p>
                            <h3 className="text-2xl font-bold text-foreground">{childStats.gpa}</h3>
                        </div>
                    </CardContent>
                </Card>
                <Card className="bg-green-50 border-green-200">
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="p-3 bg-green-100 rounded-xl text-green-600">
                            <Users className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-green-800">Attendance</p>
                            <h3 className="text-2xl font-bold text-green-900">{childStats.attendance}</h3>
                        </div>
                    </CardContent>
                </Card>
                <Card className="bg-orange-50 border-orange-200">
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="p-3 bg-orange-100 rounded-xl text-orange-600">
                            <Clock className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-orange-800">Pending Tasks</p>
                            <h3 className="text-2xl font-bold text-orange-900">{childStats.assignmentsPending}</h3>
                        </div>
                    </CardContent>
                </Card>
                <Card className="bg-blue-50 border-blue-200">
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="p-3 bg-blue-100 rounded-xl text-blue-600">
                            <BookOpen className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-blue-800">Grade Level</p>
                            <h3 className="text-2xl font-bold text-blue-900">{childStats.grade}</h3>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Activity Feed */}
                <Card className="lg:col-span-2 border-border/50">
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-6">
                            {recentActivity.map((activity, i) => (
                                <div key={i} className="flex items-start gap-4 pb-6 border-b border-border/50 last:border-0 last:pb-0">
                                    <div className={`p-2 rounded-full mt-1 ${activity.type === 'grade' ? 'bg-green-100 text-green-600' :
                                            activity.type === 'attendance' ? 'bg-blue-100 text-blue-600' :
                                                'bg-orange-100 text-orange-600'
                                        }`}>
                                        {activity.type === 'grade' ? <CheckCircle className="w-4 h-4" /> :
                                            activity.type === 'attendance' ? <Users className="w-4 h-4" /> :
                                                <FileText className="w-4 h-4" />}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between">
                                            <h4 className="font-semibold text-foreground">{activity.subject}</h4>
                                            <span className="text-xs text-muted-foreground">{activity.date}</span>
                                        </div>
                                        <p className="text-sm text-muted-foreground mt-1">
                                            {activity.type === 'grade' ? `Scored ${activity.score} on ${activity.title}` :
                                                activity.type === 'attendance' ? `Marked ${activity.status}` :
                                                    `Assignment "${activity.title}" ${activity.status}`}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Upcoming Deadlines */}
                <Card className="border-border/50">
                    <CardHeader>
                        <CardTitle>Upcoming Deadlines</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {upcomingDeadlines.map((task, i) => (
                                <div key={i} className="p-4 bg-secondary/30 rounded-xl border border-border/50">
                                    <div className="flex items-center gap-2 mb-2">
                                        <AlertCircle className="w-4 h-4 text-orange-500" />
                                        <span className="text-xs font-bold text-orange-600 uppercase">Due Soon</span>
                                    </div>
                                    <h4 className="font-semibold text-foreground">{task.title}</h4>
                                    <p className="text-sm text-muted-foreground">{task.subject}</p>
                                    <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                                        <Calendar className="w-3 h-3" /> {task.due}
                                    </p>
                                </div>
                            ))}
                            <Button variant="outline" className="w-full">View All Assignments</Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default ParentDashboard;
