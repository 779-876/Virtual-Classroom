import React from 'react';
import { motion } from 'framer-motion';
import {
    Calendar as CalendarIcon,
    CheckCircle,
    XCircle,
    AlertCircle,
    Clock
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

import { useAuth } from '../contexts/AuthContext';

const Attendance = () => {
    const { user } = useAuth();
    const isTeacher = user?.role === 'teacher';
    const [selectedDate, setSelectedDate] = React.useState(new Date().toISOString().split('T')[0]);

    // Mock Data for Teacher View
    const attendanceData = [
        { id: 1, name: "Student 1", checkIn: "08:55 AM", checkOut: "12:05 PM", status: "Present", hourly: [true, true, true, true] },
        { id: 2, name: "Student 2", checkIn: "09:15 AM", checkOut: "11:30 AM", status: "Late", hourly: [false, true, true, false] }, // Late, left early
        { id: 3, name: "Student 3", checkIn: "--", checkOut: "--", status: "Absent", hourly: [false, false, false, false] },
        { id: 4, name: "Student 4", checkIn: "09:00 AM", checkOut: "12:00 PM", status: "Present", hourly: [true, true, true, true] },
        { id: 5, name: "Student 5", checkIn: "09:05 AM", checkOut: "Present", status: "Present", hourly: [true, true, true, true] },
    ];

    const stats = [
        { label: "Present", value: "92%", color: "text-green-600", bg: "bg-green-100", icon: <CheckCircle className="w-5 h-5" /> },
        { label: "Absent", value: "3", color: "text-red-600", bg: "bg-red-100", icon: <XCircle className="w-5 h-5" /> },
        { label: "Late", value: "1", color: "text-orange-600", bg: "bg-orange-100", icon: <Clock className="w-5 h-5" /> },
    ];

    const history = [
        { date: "Oct 24, 2024", status: "Present", class: "Physics 101", time: "09:00 AM" },
        { date: "Oct 23, 2024", status: "Present", class: "Calculus I", time: "11:00 AM" },
        { date: "Oct 22, 2024", status: "Late", class: "World History", time: "02:15 PM" },
        { date: "Oct 21, 2024", status: "Absent", class: "Chemistry 101", time: "10:00 AM" },
        { date: "Oct 20, 2024", status: "Present", class: "Physics 101", time: "09:00 AM" },
    ];

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-foreground">Attendance & Engagement</h1>
                    <p className="text-muted-foreground mt-1">
                        {isTeacher ? 'Monitor live class participation and hourly presence.' : 'Track your class attendance and punctuality.'}
                    </p>
                </div>
            </div>

            {isTeacher ? (
                <div className="space-y-6">
                    {/* Class & Date Filter */}
                    <Card className="border-border/50">
                        <CardContent className="p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
                            <div className="flex gap-4 w-full md:w-auto">
                                <div className="space-y-1">
                                    <label className="text-xs font-medium text-muted-foreground">Select Class</label>
                                    <select className="flex h-9 w-40 items-center justify-between rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50">
                                        <option>Physics 101</option>
                                        <option>Calculus I</option>
                                    </select>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-medium text-muted-foreground">Date</label>
                                    <input
                                        type="date"
                                        value={selectedDate}
                                        onChange={(e) => setSelectedDate(e.target.value)}
                                        className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                                    />
                                </div>
                            </div>
                            <div className="flex gap-2 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1"><div className="w-3 h-3 bg-green-500 rounded-sm"></div> Present</span>
                                <span className="flex items-center gap-1"><div className="w-3 h-3 bg-red-200 rounded-sm"></div> Absent</span>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Hourly Check-in Table */}
                    <Card className="border-border/50 overflow-hidden">
                        <CardHeader className="bg-muted/30 pb-4">
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-lg">Live Session Log</CardTitle>
                                <div className="text-sm font-normal text-muted-foreground">Detailed Hourly Breakdown</div>
                            </div>
                            {/* Time Scale Header */}
                            <div className="grid grid-cols-12 gap-4 mt-4 text-xs font-medium text-muted-foreground pl-[200px] border-t border-border/50 pt-2">
                                <div className="col-span-3 text-center border-r border-border/30">9:00 AM - 10:00 AM</div>
                                <div className="col-span-3 text-center border-r border-border/30">10:00 AM - 11:00 AM</div>
                                <div className="col-span-3 text-center border-r border-border/30">11:00 AM - 12:00 PM</div>
                                <div className="col-span-3 text-center">12:00 PM - 1:00 PM</div>
                            </div>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="divide-y divide-border/50">
                                {attendanceData.map((student) => (
                                    <motion.div
                                        key={student.id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="flex items-center p-4 hover:bg-secondary/10 transition-colors group"
                                    >
                                        {/* Student Info */}
                                        <div className="w-[200px] shrink-0 flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-xs font-bold text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                                                S{student.id}
                                            </div>
                                            <div>
                                                <p className="font-medium text-sm">{student.name}</p>
                                                <div className="flex gap-2 text-[10px] text-muted-foreground mt-0.5">
                                                    <span className="text-green-600 flex items-center gap-0.5"><Clock className="w-3 h-3" /> In: {student.checkIn}</span>
                                                    {student.checkOut !== "--" && <span className="text-orange-600">Out: {student.checkOut}</span>}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Hourly Visualization */}
                                        <div className="flex-1 grid grid-cols-12 gap-4 h-8 items-center">
                                            {student.hourly.map((isPresent, i) => (
                                                <div key={i} className="col-span-3 h-full px-1 py-1">
                                                    <div
                                                        className={`w-full h-full rounded-md transition-all ${isPresent ? 'bg-green-500/20 border border-green-500/30' : 'bg-red-500/10 border border-red-500/20 dashed'}`}
                                                    >
                                                        {isPresent && <div className="w-full h-full bg-green-500/40 rounded-sm"></div>}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Status Badge */}
                                        <div className="w-[100px] shrink-0 flex justify-end pl-4">
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${student.status === 'Present' ? 'bg-green-100 text-green-700 border-green-200' :
                                                student.status === 'Absent' ? 'bg-red-100 text-red-700 border-red-200' :
                                                    'bg-orange-100 text-orange-700 border-orange-200'
                                                }`}>
                                                {student.status}
                                            </span>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            ) : (
                <div className="space-y-8">
                    {/* Student View Content (Original Stats Grid) */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card className="border-border/50">
                                    <CardContent className="p-6 flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                                            <h3 className={`text-3xl font-bold mt-1 ${stat.color}`}>{stat.value}</h3>
                                        </div>
                                        <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                                            {stat.icon}
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>

                    {/* Attendance Warning */}
                    <Card className="bg-orange-50 border-orange-200">
                        <CardContent className="p-4 flex items-start gap-4">
                            <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5" />
                            <div>
                                <h4 className="font-semibold text-orange-900">Attendance Alert</h4>
                                <p className="text-sm text-orange-800 mt-1">
                                    You missed Chemistry 101 on Oct 21. Please review the lecture recording to catch up on "Stoichiometry Basics".
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* History List */}
                    <Card className="border-border/50">
                        <CardHeader>
                            <CardTitle className="text-lg">Recent History</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="divide-y divide-border/50">
                                {history.map((record, i) => (
                                    <div key={i} className="flex items-center justify-between p-4 hover:bg-secondary/20 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className="p-2 bg-secondary rounded-lg text-muted-foreground">
                                                <CalendarIcon className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="font-medium text-foreground">{record.class}</p>
                                                <p className="text-sm text-muted-foreground">{record.date} • {record.time}</p>
                                            </div>
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${record.status === 'Present' ? 'bg-green-100 text-green-700' :
                                            record.status === 'Absent' ? 'bg-red-100 text-red-700' :
                                                'bg-orange-100 text-orange-700'
                                            }`}>
                                            {record.status}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    );
};

export default Attendance;
