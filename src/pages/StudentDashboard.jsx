import React from 'react';
import { motion } from 'framer-motion';
import {
    BookOpen,
    Clock,
    CheckCircle,
    TrendingUp,
    AlertCircle,
    PlayCircle,
    FileText,
    Brain
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "../components/ui/dialog";
import { Input } from "../components/ui/input";

const StudentDashboard = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    const [isReviewOpen, setIsReviewOpen] = React.useState(false);
    const [isCalendarOpen, setIsCalendarOpen] = React.useState(false);
    const [isTutorOpen, setIsTutorOpen] = React.useState(false);

    // Mock Calendar Data
    const calendarDays = Array.from({ length: 35 }, (_, i) => {
        const day = i - 2; // Offset to start from previous month
        return {
            date: day > 0 && day <= 30 ? day : null,
            hasEvent: [5, 12, 18, 24].includes(day),
            isToday: day === 24
        };
    });

    return (
        <div className="space-y-8">
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-8"
            >
                {/* Welcome Section */}
                <motion.div variants={itemVariants}>
                    <h1 className="text-3xl font-bold text-foreground">Hello, Alex</h1>
                    <p className="text-muted-foreground mt-1">You have 3 assignments due this week. Keep it up!</p>
                </motion.div>

                {/* Stats Grid */}
                <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <Card className="border-border/50 shadow-sm hover:shadow-md transition-all">
                        <CardContent className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Attendance</p>
                                    <h3 className="text-2xl font-bold text-foreground mt-1">92%</h3>
                                </div>
                                <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                                    <CheckCircle className="w-5 h-5" />
                                </div>
                            </div>
                            <div className="text-xs text-muted-foreground">
                                <span className="text-green-600 font-medium">Good</span> • No absence this week
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-border/50 shadow-sm hover:shadow-md transition-all">
                        <CardContent className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Assignments</p>
                                    <h3 className="text-2xl font-bold text-foreground mt-1">12/15</h3>
                                </div>
                                <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                                    <FileText className="w-5 h-5" />
                                </div>
                            </div>
                            <div className="text-xs text-muted-foreground">
                                <span className="text-orange-500 font-medium">3 Pending</span> • Due in 2 days
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-border/50 shadow-sm hover:shadow-md transition-all">
                        <CardContent className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Avg. Grade</p>
                                    <h3 className="text-2xl font-bold text-foreground mt-1">B+</h3>
                                </div>
                                <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
                                    <TrendingUp className="w-5 h-5" />
                                </div>
                            </div>
                            <div className="text-xs text-muted-foreground">
                                <span className="text-green-600 font-medium">+5%</span> from last month
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-border/50 shadow-sm hover:shadow-md transition-all">
                        <CardContent className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Study Time</p>
                                    <h3 className="text-2xl font-bold text-foreground mt-1">14h</h3>
                                </div>
                                <div className="p-2 bg-orange-100 text-orange-600 rounded-lg">
                                    <Clock className="w-5 h-5" />
                                </div>
                            </div>
                            <div className="text-xs text-muted-foreground">
                                This week
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content Area */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* AI Recommendations */}
                        <motion.div variants={itemVariants}>
                            <div className="flex items-center gap-2 mb-4">
                                <Brain className="w-5 h-5 text-primary" />
                                <h2 className="text-xl font-bold text-foreground">AI Study Recommendations</h2>
                            </div>
                            <div className="grid gap-4">
                                <div className="p-4 rounded-xl border border-primary/20 bg-primary/5 flex items-start gap-4">
                                    <div className="p-2 bg-background rounded-lg text-primary shadow-sm">
                                        <AlertCircle className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-foreground">Review Thermodynamics</h4>
                                        <p className="text-sm text-muted-foreground mt-1">
                                            Your recent quiz score in Physics was lower than usual. We've generated a quick summary and flashcards for Chapter 4.
                                        </p>
                                        <Button onClick={() => setIsReviewOpen(true)} size="sm" className="mt-3 bg-primary text-primary-foreground hover:bg-primary/90">
                                            Start Review
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Recent Materials */}
                        <motion.div variants={itemVariants}>
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-xl font-bold text-foreground">Continue Learning</h2>
                                <Button variant="link" className="text-primary">View All</Button>
                            </div>
                            <div className="space-y-4">
                                {[
                                    { title: "Introduction to Calculus", type: "Video", progress: 75, time: "15 mins left" },
                                    { title: "Organic Chemistry Basics", type: "PDF", progress: 30, time: "10 pages left" },
                                    { title: "World History: WWII", type: "Quiz", progress: 0, time: "Not started" }
                                ].map((item, i) => (
                                    <div key={i} className="group p-4 rounded-xl border border-border/50 bg-card hover:border-primary/50 transition-all flex items-center gap-4">
                                        <div className="p-3 rounded-lg bg-secondary text-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                                            {item.type === 'Video' ? <PlayCircle className="w-6 h-6" /> :
                                                item.type === 'PDF' ? <BookOpen className="w-6 h-6" /> :
                                                    <FileText className="w-6 h-6" />}
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-medium text-foreground">{item.title}</h4>
                                            <div className="flex items-center gap-4 mt-1">
                                                <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
                                                    <div className="h-full bg-primary rounded-full" style={{ width: `${item.progress}%` }}></div>
                                                </div>
                                                <span className="text-xs text-muted-foreground whitespace-nowrap">{item.time}</span>
                                            </div>
                                        </div>
                                        <Button variant="ghost" size="sm">Resume</Button>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Sidebar / Upcoming */}
                    <motion.div variants={itemVariants} className="space-y-6">
                        <Card className="border-border/50">
                            <CardHeader>
                                <CardTitle className="text-lg">Upcoming Due Dates</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {[
                                    { title: "Physics Lab Report", date: "Tomorrow, 11:59 PM", color: "text-orange-500 bg-orange-50" },
                                    { title: "Math Problem Set 4", date: "Wed, Oct 25", color: "text-blue-500 bg-blue-50" },
                                    { title: "History Essay Draft", date: "Fri, Oct 27", color: "text-green-500 bg-green-50" }
                                ].map((task, i) => (
                                    <div key={i} className="flex items-start gap-3 p-3 rounded-lg hover:bg-secondary/30 transition-colors">
                                        <div className={`mt-0.5 w-2 h-2 rounded-full ${task.color.split(' ')[0]} bg-current`}></div>
                                        <div>
                                            <p className="text-sm font-medium text-foreground">{task.title}</p>
                                            <p className="text-xs text-muted-foreground">{task.date}</p>
                                        </div>
                                    </div>
                                ))}
                                <Button onClick={() => setIsCalendarOpen(true)} variant="outline" className="w-full mt-2">View Calendar</Button>
                            </CardContent>
                        </Card>

                        <Card className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground border-none">
                            <CardContent className="p-6">
                                <h3 className="font-bold text-lg mb-2">Need Help?</h3>
                                <p className="text-sm opacity-90 mb-4">
                                    Ask our AI tutor any question about your study materials.
                                </p>
                                <Button onClick={() => setIsTutorOpen(true)} variant="secondary" className="w-full text-primary font-semibold">
                                    Ask AI Tutor
                                </Button>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </motion.div>

            {/* Dialogs */}
            <Dialog open={isReviewOpen} onOpenChange={setIsReviewOpen}>
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>Review: Thermodynamics Chapter 4</DialogTitle>
                        <DialogDescription>AI-generated summary and flashcards based on your recent quiz performance.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <div className="bg-secondary/30 p-4 rounded-lg">
                            <h4 className="font-semibold mb-2 flex items-center gap-2"><Brain className="w-4 h-4 text-purple-600" /> Key Concept Summary</h4>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                The <strong>Second Law of Thermodynamics</strong> states that the total entropy of an isolated system can never decrease over time.
                                Remember that heat always flows spontaneously from hotter to colder bodies.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {[1, 2].map(i => (
                                <Card key={i} className="bg-card border-border/50">
                                    <CardContent className="p-4 flex flex-col items-center justify-center text-center h-40 cursor-pointer hover:bg-secondary/20 transition-colors">
                                        <p className="text-sm font-medium text-muted-foreground mb-2">Flashcard {i}</p>
                                        <p className="font-semibold text-foreground">What is Entropy?</p>
                                        <p className="text-xs text-muted-foreground mt-4">(Click to flip)</p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                    <DialogFooter>
                        <Button onClick={() => setIsReviewOpen(false)}>Close Review</Button>
                        <Button>Start Practice Quiz</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <Dialog open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
                <DialogContent className="max-w-3xl">
                    <DialogHeader>
                        <DialogTitle>Academic Calendar</DialogTitle>
                        <DialogDescription>Your schedule, assignments, and exams for October 2024.</DialogDescription>
                    </DialogHeader>
                    <div className="py-4">
                        <div className="grid grid-cols-7 gap-px bg-border rounded-lg overflow-hidden border border-border">
                            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                                <div key={day} className="bg-muted/50 p-2 text-center text-xs font-semibold text-muted-foreground">
                                    {day}
                                </div>
                            ))}
                            {calendarDays.map((date, i) => (
                                <div key={i} className={`bg-card min-h-[80px] p-2 relative ${!date.date && 'bg-muted/10'}`}>
                                    {date.date && (
                                        <>
                                            <span className={`text-xs font-medium ${date.isToday ? 'bg-primary text-primary-foreground w-6 h-6 flex items-center justify-center rounded-full' : 'text-muted-foreground'}`}>
                                                {date.date}
                                            </span>
                                            {date.hasEvent && (
                                                <div className="mt-1 text-[10px] bg-blue-100 text-blue-700 px-1 py-0.5 rounded truncate">
                                                    Assignment Due
                                                </div>
                                            )}
                                        </>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </DialogContent>
            </Dialog>

            <Dialog open={isTutorOpen} onOpenChange={setIsTutorOpen}>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <Brain className="w-5 h-5 text-primary" /> AI Tutor
                        </DialogTitle>
                        <DialogDescription>Ask me anything about your courses!</DialogDescription>
                    </DialogHeader>
                    <div className="h-[300px] bg-secondary/20 rounded-lg p-4 mb-4 overflow-y-auto space-y-3">
                        <div className="flex gap-2">
                            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs">AI</div>
                            <div className="bg-background border rounded-lg p-2 text-sm max-w-[80%]">
                                Hi Alex! How can I help you with your studies today?
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <Input placeholder="Type your question..." />
                        <Button size="icon"><PlayCircle className="w-4 h-4" /></Button>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default StudentDashboard;
