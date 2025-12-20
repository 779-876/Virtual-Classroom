import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Plus,
    Search,
    Filter,
    MoreVertical,
    FileText,
    Calendar,
    Users,
    CheckCircle,
    Clock
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";

const TeacherAssignments = () => {
    const [activeTab, setActiveTab] = useState('active');

    const assignments = [
        {
            id: 1,
            title: "Thermodynamics Lab Report",
            class: "Physics 101",
            dueDate: "Oct 24, 2024",
            submitted: 28,
            total: 32,
            status: "Active"
        },
        {
            id: 2,
            title: "Calculus Mid-Term Prep",
            class: "Calculus I",
            dueDate: "Oct 20, 2024",
            submitted: 30,
            total: 30,
            status: "Grading"
        },
        {
            id: 3,
            title: "World History Essay",
            class: "History 202",
            dueDate: "Oct 15, 2024",
            submitted: 25,
            total: 28,
            status: "Completed"
        }
    ];

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-foreground">Assignment Management</h1>
                    <p className="text-muted-foreground mt-1">Create, track, and grade student assignments.</p>
                </div>
                <Button className="gap-2">
                    <Plus className="w-4 h-4" /> Create Assignment
                </Button>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-primary/5 border-primary/20">
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="p-3 bg-primary/10 rounded-xl text-primary">
                            <Clock className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Pending Grading</p>
                            <h3 className="text-2xl font-bold text-foreground">12</h3>
                        </div>
                    </CardContent>
                </Card>
                <Card className="bg-orange-50 border-orange-200">
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="p-3 bg-orange-100 rounded-xl text-orange-600">
                            <Users className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-orange-800">Missing Submissions</p>
                            <h3 className="text-2xl font-bold text-orange-900">8</h3>
                        </div>
                    </CardContent>
                </Card>
                <Card className="bg-green-50 border-green-200">
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="p-3 bg-green-100 rounded-xl text-green-600">
                            <CheckCircle className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-green-800">Avg. Completion</p>
                            <h3 className="text-2xl font-bold text-green-900">94%</h3>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Main Content */}
            <Card className="border-border/50">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                    <div className="flex gap-2">
                        {['active', 'grading', 'completed'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${activeTab === tab
                                        ? 'bg-secondary text-foreground'
                                        : 'text-muted-foreground hover:bg-secondary/50'
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="relative w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search assignments..." className="pl-9 h-9" />
                        </div>
                        <Button variant="outline" size="icon" className="h-9 w-9">
                            <Filter className="w-4 h-4" />
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {assignments.map((assignment) => (
                            <motion.div
                                key={assignment.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex items-center justify-between p-4 rounded-xl border border-border/50 hover:border-primary/50 transition-colors bg-card"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-secondary rounded-lg">
                                        <FileText className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-foreground">{assignment.title}</h3>
                                        <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                                            <span className="flex items-center gap-1">
                                                <Users className="w-3 h-3" /> {assignment.class}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Calendar className="w-3 h-3" /> Due {assignment.dueDate}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-8">
                                    <div className="text-right">
                                        <p className="text-sm font-medium text-foreground">{assignment.submitted}/{assignment.total}</p>
                                        <p className="text-xs text-muted-foreground">Submitted</p>
                                    </div>
                                    <div className="w-24 h-2 bg-secondary rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-primary rounded-full"
                                            style={{ width: `${(assignment.submitted / assignment.total) * 100}%` }}
                                        />
                                    </div>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon">
                                                <MoreVertical className="w-4 h-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem>View Submissions</DropdownMenuItem>
                                            <DropdownMenuItem>Edit Details</DropdownMenuItem>
                                            <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default TeacherAssignments;
