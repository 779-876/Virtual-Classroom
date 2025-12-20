import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    FileText,
    Clock,
    CheckCircle,
    AlertCircle,
    ChevronRight,
    Upload,
    Filter,
    Brain
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "../components/ui/dialog";
import { Label } from "../components/ui/label";

const Assignments = () => {
    const [filter, setFilter] = useState('all');
    const [isSubmitOpen, setIsSubmitOpen] = useState(false);

    const assignments = [
        {
            id: 1,
            title: "Physics Lab Report: Thermodynamics",
            course: "Physics 101",
            dueDate: "2024-10-24T23:59:00",
            status: "pending",
            description: "Submit your lab report covering the three laws of thermodynamics observed in the experiment.",
            aiHelp: true
        },
        {
            id: 2,
            title: "Calculus Problem Set 4",
            course: "Calculus I",
            dueDate: "2024-10-25T23:59:00",
            status: "pending",
            description: "Complete problems 1-20 from Chapter 4.2.",
            aiHelp: false
        },
        {
            id: 3,
            title: "History Essay: Causes of WWII",
            course: "World History",
            dueDate: "2024-10-20T23:59:00",
            status: "submitted",
            grade: "A-",
            feedback: "Great analysis of economic factors. Consider expanding on the political alliances.",
            aiHelp: true
        },
        {
            id: 4,
            title: "Chemistry Quiz Prep",
            course: "Chemistry 101",
            dueDate: "2024-10-18T23:59:00",
            status: "late",
            description: "Complete the practice quiz on stoichiometry.",
            aiHelp: true
        }
    ];

    const filteredAssignments = assignments.filter(a => {
        if (filter === 'all') return true;
        return a.status === filter;
    });

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending': return 'text-orange-500 bg-orange-50 border-orange-200';
            case 'submitted': return 'text-green-500 bg-green-50 border-green-200';
            case 'late': return 'text-red-500 bg-red-50 border-red-200';
            default: return 'text-gray-500 bg-gray-50 border-gray-200';
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-foreground">My Assignments</h1>
                    <p className="text-muted-foreground mt-1">Manage your tasks and track your progress.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" className="gap-2">
                        <Filter className="w-4 h-4" /> Filter
                    </Button>
                    <Button onClick={() => setIsSubmitOpen(true)} className="gap-2 bg-primary text-primary-foreground">
                        <Upload className="w-4 h-4" /> Submit Work
                    </Button>
                </div>
            </div>

            {/* Filters */}
            <div className="flex gap-2 overflow-x-auto pb-2">
                {['all', 'pending', 'submitted', 'late'].map((f) => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-4 py-2 rounded-full text-sm font-medium capitalize transition-colors ${filter === f
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-secondary text-muted-foreground hover:bg-secondary/80'
                            }`}
                    >
                        {f}
                    </button>
                ))}
            </div>

            {/* Assignments List */}
            <div className="grid gap-4">
                {filteredAssignments.map((assignment) => (
                    <motion.div
                        key={assignment.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="group"
                    >
                        <Card className="hover:shadow-md transition-all border-border/50">
                            <CardContent className="p-6 flex flex-col md:flex-row gap-6 items-start md:items-center">
                                <div className={`p-3 rounded-xl ${getStatusColor(assignment.status)}`}>
                                    <FileText className="w-6 h-6" />
                                </div>

                                <div className="flex-1 space-y-1">
                                    <div className="flex items-center gap-2">
                                        <h3 className="font-semibold text-lg text-foreground">{assignment.title}</h3>
                                        {assignment.aiHelp && (
                                            <span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-600 text-xs font-medium flex items-center gap-1">
                                                <Brain className="w-3 h-3" /> AI Help Available
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-sm text-muted-foreground">{assignment.course} • Due {new Date(assignment.dueDate).toLocaleDateString()}</p>
                                    <p className="text-sm text-foreground/80 mt-2 line-clamp-1">{assignment.description || assignment.feedback}</p>
                                </div>

                                <div className="flex items-center gap-4 w-full md:w-auto mt-4 md:mt-0">
                                    <div className={`px-3 py-1 rounded-full text-xs font-medium capitalize border ${getStatusColor(assignment.status)}`}>
                                        {assignment.status}
                                    </div>
                                    <Button variant="ghost" size="icon">
                                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {/* Submit Work Dialog */}
            <Dialog open={isSubmitOpen} onOpenChange={setIsSubmitOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Submit Assignment</DialogTitle>
                        <DialogDescription>Upload your homework file. Supported formats: PDF, DOCX, JPG.</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="course">Course</Label>
                            <select id="course" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                                <option>Physics 101</option>
                                <option>Calculus I</option>
                                <option>World History</option>
                            </select>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="file">File</Label>
                            <div className="border-2 border-dashed border-input p-6 rounded-lg flex flex-col items-center justify-center text-center cursor-pointer hover:bg-secondary/20 transition-colors">
                                <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                                <span className="text-sm text-muted-foreground">Drag & drop or click to upload</span>
                                <Input id="file" type="file" className="hidden" />
                            </div>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="remarks">Remarks (Optional)</Label>
                            <Input id="remarks" placeholder="Any comments for the teacher..." />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button onClick={() => setIsSubmitOpen(false)}>Submit Work</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default Assignments;
