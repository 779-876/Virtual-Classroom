import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Calendar,
    Clock,
    Video,
    PlayCircle,
    Plus,
    Users,
    MoreVertical,
    Search
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter,
} from "../components/ui/dialog";
import { Label } from "../components/ui/label";

const LiveClasses = () => {
    const { user } = useAuth(); // Assuming user object has a 'role' property
    const [activeTab, setActiveTab] = useState('upcoming');
    const [isScheduleOpen, setIsScheduleOpen] = useState(false);

    // Mock Data
    const [upcomingClasses, setUpcomingClasses] = useState([
        {
            id: 1,
            title: "Thermodynamics: The Second Law",
            instructor: "Dr. Robert Langdon",
            subject: "Physics 101",
            date: "Today",
            time: "10:00 AM",
            duration: "60 min",
            attendees: 34,
            status: "live"
        },
        {
            id: 2,
            title: "Calculus: Derivatives Review",
            instructor: "Prof. Sarah Connor",
            subject: "Calculus I",
            date: "Tomorrow",
            time: "02:00 PM",
            duration: "45 min",
            attendees: 12,
            status: "scheduled"
        }
    ]);

    const [pastClasses, setPastClasses] = useState([
        {
            id: 101,
            title: "Intro to Kinematics",
            instructor: "Dr. Robert Langdon",
            subject: "Physics 101",
            date: "Oct 20, 2024",
            duration: "55 min",
            views: 128
        },
        {
            id: 102,
            title: "World War II: The Aftermath",
            instructor: "Dr. Henry Jones",
            subject: "History 202",
            date: "Oct 18, 2024",
            duration: "60 min",
            views: 95
        }
    ]);

    const handleScheduleClass = (e) => {
        e.preventDefault();
        // Logic to add class would go here
        setIsScheduleOpen(false);
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-foreground">Live Classroom</h1>
                    <p className="text-muted-foreground mt-1">
                        {user?.role === 'teacher'
                            ? "Schedule and manage your live sessions."
                            : "Join live lectures or watch past recordings."}
                    </p>
                </div>
                {user?.role === 'teacher' && (
                    <Dialog open={isScheduleOpen} onOpenChange={setIsScheduleOpen}>
                        <DialogTrigger asChild>
                            <Button className="gap-2">
                                <Plus className="w-4 h-4" /> Schedule Class
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Schedule a Live Class</DialogTitle>
                                <DialogDescription>
                                    Set up a new live session for your students.
                                </DialogDescription>
                            </DialogHeader>
                            <form onSubmit={handleScheduleClass} className="space-y-4 py-4">
                                <div className="space-y-2">
                                    <Label htmlFor="title">Class Title</Label>
                                    <Input id="title" placeholder="e.g., Advanced Thermodynamics" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="date">Date</Label>
                                        <Input id="date" type="date" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="time">Time</Label>
                                        <Input id="time" type="time" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="subject">Subject/Course</Label>
                                    <Input id="subject" placeholder="e.g., Physics 101" />
                                </div>
                                <DialogFooter>
                                    <Button type="submit">Schedule Session</Button>
                                </DialogFooter>
                            </form>
                        </DialogContent>
                    </Dialog>
                )}
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-4 border-b border-border/50">
                <button
                    onClick={() => setActiveTab('upcoming')}
                    className={`pb-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'upcoming'
                            ? 'border-primary text-primary'
                            : 'border-transparent text-muted-foreground hover:text-foreground'
                        }`}
                >
                    Upcoming Classes
                </button>
                <button
                    onClick={() => setActiveTab('past')}
                    className={`pb-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'past'
                            ? 'border-primary text-primary'
                            : 'border-transparent text-muted-foreground hover:text-foreground'
                        }`}
                >
                    Previous Recordings
                </button>
            </div>

            {/* Content */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeTab === 'upcoming' ? (
                    upcomingClasses.map((session) => (
                        <motion.div
                            key={session.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <Card className={`border-border/50 hover:shadow-md transition-all ${session.status === 'live' ? 'border-red-200 bg-red-50/10' : ''}`}>
                                <CardHeader className="pb-3">
                                    <div className="flex justify-between items-start">
                                        <span className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wide ${session.status === 'live'
                                                ? 'bg-red-100 text-red-600 animate-pulse'
                                                : 'bg-secondary text-muted-foreground'
                                            }`}>
                                            {session.status === 'live' ? '● Live Now' : 'Scheduled'}
                                        </span>
                                        <Button variant="ghost" size="icon" className="h-8 w-8">
                                            <MoreVertical className="w-4 h-4" />
                                        </Button>
                                    </div>
                                    <CardTitle className="text-lg mt-2">{session.title}</CardTitle>
                                    <CardDescription>{session.subject}</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="space-y-2 text-sm text-muted-foreground">
                                        <div className="flex items-center gap-2">
                                            <Users className="w-4 h-4" /> {session.instructor}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Calendar className="w-4 h-4" /> {session.date} • {session.time}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Clock className="w-4 h-4" /> {session.duration}
                                        </div>
                                    </div>

                                    <Link to="/live-class">
                                        <Button className={`w-full ${session.status === 'live' ? 'bg-red-600 hover:bg-red-700' : ''}`}>
                                            {session.status === 'live' ? 'Join Class Now' : 'Set Reminder'}
                                        </Button>
                                    </Link>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))
                ) : (
                    pastClasses.map((recording) => (
                        <motion.div
                            key={recording.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <Card className="border-border/50 hover:shadow-md transition-all overflow-hidden group">
                                <div className="aspect-video bg-zinc-900 relative flex items-center justify-center">
                                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                                    <PlayCircle className="w-12 h-12 text-white opacity-80 group-hover:scale-110 transition-transform duration-300" />
                                    <span className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                                        {recording.duration}
                                    </span>
                                </div>
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-base line-clamp-1">{recording.title}</CardTitle>
                                    <CardDescription>{recording.subject}</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                                        <span>{recording.date}</span>
                                        <span>{recording.views} views</span>
                                    </div>
                                    <Button variant="secondary" className="w-full mt-4">Watch Recording</Button>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))
                )}
            </div>
        </div>
    );
};

export default LiveClasses;
