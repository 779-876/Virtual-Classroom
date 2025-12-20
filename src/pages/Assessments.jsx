import React from 'react';
import { motion } from 'framer-motion';
import {
    Clock,
    CheckCircle,
    AlertCircle,
    ChevronRight,
    PlayCircle,
    Calendar
} from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';

const Assessments = () => {
    const assessments = [
        {
            id: 1,
            title: "Mid-Term Physics Exam",
            course: "Physics 101",
            duration: "60 mins",
            questions: 25,
            status: "available",
            dueDate: "Due Tomorrow, 10:00 AM",
            topics: ["Thermodynamics", "Kinematics", "Forces"]
        },
        {
            id: 2,
            title: "Calculus Quiz: Derivatives",
            course: "Calculus I",
            duration: "30 mins",
            questions: 10,
            status: "completed",
            score: "85%",
            date: "Completed Oct 15",
            topics: ["Chain Rule", "Product Rule"]
        },
        {
            id: 3,
            title: "History Knowledge Check",
            course: "World History",
            duration: "15 mins",
            questions: 15,
            status: "missed",
            dueDate: "Due Oct 10",
            topics: ["WWII Causes"]
        }
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'available': return 'text-blue-600 bg-blue-50 border-blue-200';
            case 'completed': return 'text-green-600 bg-green-50 border-green-200';
            case 'missed': return 'text-red-600 bg-red-50 border-red-200';
            default: return 'text-gray-600 bg-gray-50 border-gray-200';
        }
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-foreground">My Assessments</h1>
                <p className="text-muted-foreground mt-1">Take quizzes and track your exam performance.</p>
            </div>

            <div className="grid gap-4">
                {assessments.map((assessment, index) => (
                    <motion.div
                        key={assessment.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <Card className="hover:shadow-md transition-all border-border/50">
                            <CardContent className="p-6 flex flex-col md:flex-row gap-6 items-start md:items-center">
                                <div className={`p-4 rounded-xl ${getStatusColor(assessment.status)}`}>
                                    {assessment.status === 'available' ? <PlayCircle className="w-6 h-6" /> :
                                        assessment.status === 'completed' ? <CheckCircle className="w-6 h-6" /> :
                                            <AlertCircle className="w-6 h-6" />}
                                </div>

                                <div className="flex-1 space-y-2">
                                    <div className="flex items-center justify-between md:justify-start gap-4">
                                        <h3 className="font-semibold text-lg text-foreground">{assessment.title}</h3>
                                        <span className={`text-xs font-medium px-2 py-1 rounded-full capitalize border ${getStatusColor(assessment.status)}`}>
                                            {assessment.status}
                                        </span>
                                    </div>

                                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                                        <span className="flex items-center gap-1">
                                            <Calendar className="w-4 h-4" /> {assessment.status === 'completed' ? assessment.date : assessment.dueDate}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Clock className="w-4 h-4" /> {assessment.duration}
                                        </span>
                                        <span>{assessment.questions} Questions</span>
                                    </div>

                                    <div className="flex flex-wrap gap-2 mt-2">
                                        {assessment.topics.map((topic, i) => (
                                            <span key={i} className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-md">
                                                {topic}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="w-full md:w-auto flex flex-col items-end gap-2">
                                    {assessment.status === 'available' && (
                                        <Link to={`/assessment/${assessment.id}`}>
                                            <Button className="w-full md:w-auto bg-primary text-primary-foreground">
                                                Start Assessment
                                            </Button>
                                        </Link>
                                    )}
                                    {assessment.status === 'completed' && (
                                        <div className="text-right">
                                            <span className="block text-2xl font-bold text-green-600">{assessment.score}</span>
                                            <span className="text-xs text-muted-foreground">Score</span>
                                        </div>
                                    )}
                                    {assessment.status === 'missed' && (
                                        <Button variant="outline" className="w-full md:w-auto text-destructive border-destructive/50 hover:bg-destructive/10">
                                            Request Retake
                                        </Button>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Assessments;
