import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Clock,
    AlertTriangle,
    CheckCircle,
    ChevronRight,
    ChevronLeft,
    Flag
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';

const AssessmentTaker = () => {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [timeLeft, setTimeLeft] = useState(3600); // 60 minutes in seconds
    const [answers, setAnswers] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    // Mock Assessment Data
    const assessment = {
        title: "Mid-Term Physics Exam",
        questions: [
            {
                id: 1,
                text: "Which law of thermodynamics states that energy cannot be created or destroyed?",
                options: ["First Law", "Second Law", "Third Law", "Zeroth Law"],
                type: "mcq"
            },
            {
                id: 2,
                text: "Calculate the work done when a gas expands from 2L to 5L at a constant pressure of 3 atm.",
                options: ["9 L·atm", "6 L·atm", "15 L·atm", "3 L·atm"],
                type: "mcq"
            },
            {
                id: 3,
                text: "Explain the concept of Entropy in your own words.",
                type: "text"
            }
        ]
    };

    useEffect(() => {
        if (timeLeft > 0 && !isSubmitted) {
            const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
            return () => clearInterval(timer);
        }
    }, [timeLeft, isSubmitted]);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    const handleAnswer = (value) => {
        setAnswers({ ...answers, [currentQuestion]: value });
    };

    const handleSubmit = () => {
        setIsSubmitted(true);
    };

    if (isSubmitted) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center"
                >
                    <CheckCircle className="w-12 h-12 text-green-600" />
                </motion.div>
                <div>
                    <h2 className="text-3xl font-bold text-foreground">Assessment Submitted!</h2>
                    <p className="text-muted-foreground mt-2">Your responses have been recorded. AI is grading your work...</p>
                </div>
                <div className="p-6 bg-secondary/30 rounded-xl max-w-md w-full">
                    <h3 className="font-semibold mb-4">Preliminary AI Feedback</h3>
                    <div className="space-y-3 text-left">
                        <div className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                            <p className="text-sm">Question 1: Correct. First Law is conservation of energy.</p>
                        </div>
                        <div className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                            <p className="text-sm">Question 2: Correct. W = PΔV = 3 * (5-2) = 9.</p>
                        </div>
                        <div className="flex items-start gap-3">
                            <Clock className="w-5 h-5 text-orange-500 mt-0.5" />
                            <p className="text-sm">Question 3: Pending review. AI analysis suggests strong understanding of disorder.</p>
                        </div>
                    </div>
                </div>
                <Link to="/dashboard">
                    <Button size="lg">Return to Dashboard</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between sticky top-0 bg-background/95 backdrop-blur z-10 py-4 border-b border-border/50">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">{assessment.title}</h1>
                    <p className="text-sm text-muted-foreground">Question {currentQuestion + 1} of {assessment.questions.length}</p>
                </div>
                <div className={`flex items-center gap-2 px-4 py-2 rounded-full font-mono font-bold ${timeLeft < 300 ? 'bg-red-100 text-red-600' : 'bg-secondary text-foreground'}`}>
                    <Clock className="w-4 h-4" />
                    {formatTime(timeLeft)}
                </div>
            </div>

            {/* Question Card */}
            <Card className="min-h-[400px] flex flex-col">
                <CardContent className="p-8 flex-1 flex flex-col">
                    <div className="flex-1">
                        <h2 className="text-xl font-medium mb-8 leading-relaxed">
                            {assessment.questions[currentQuestion].text}
                        </h2>

                        {assessment.questions[currentQuestion].type === 'mcq' ? (
                            <div className="space-y-3">
                                {assessment.questions[currentQuestion].options.map((option, index) => (
                                    <button
                                        key={index}
                                        onClick={() => handleAnswer(option)}
                                        className={`w-full text-left p-4 rounded-xl border transition-all ${answers[currentQuestion] === option
                                                ? 'border-primary bg-primary/10 ring-1 ring-primary'
                                                : 'border-border hover:bg-secondary/50'
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${answers[currentQuestion] === option ? 'border-primary bg-primary' : 'border-muted-foreground'
                                                }`}>
                                                {answers[currentQuestion] === option && <div className="w-2 h-2 bg-white rounded-full" />}
                                            </div>
                                            {option}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        ) : (
                            <textarea
                                value={answers[currentQuestion] || ''}
                                onChange={(e) => handleAnswer(e.target.value)}
                                placeholder="Type your answer here..."
                                className="w-full h-48 p-4 rounded-xl border border-border bg-secondary/10 focus:bg-background focus:border-primary/50 resize-none outline-none transition-all"
                            />
                        )}
                    </div>

                    {/* Navigation */}
                    <div className="flex justify-between items-center mt-8 pt-8 border-t border-border/50">
                        <Button
                            variant="outline"
                            onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
                            disabled={currentQuestion === 0}
                        >
                            <ChevronLeft className="w-4 h-4 mr-2" /> Previous
                        </Button>

                        <div className="flex gap-2">
                            <Button variant="ghost" className="text-orange-500 hover:text-orange-600 hover:bg-orange-50">
                                <Flag className="w-4 h-4 mr-2" /> Flag for Review
                            </Button>
                            {currentQuestion === assessment.questions.length - 1 ? (
                                <Button onClick={handleSubmit} className="bg-green-600 hover:bg-green-700 text-white">
                                    Submit Assessment
                                </Button>
                            ) : (
                                <Button onClick={() => setCurrentQuestion(prev => Math.min(assessment.questions.length - 1, prev + 1))}>
                                    Next <ChevronRight className="w-4 h-4 ml-2" />
                                </Button>
                            )}
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Question Navigator */}
            <div className="flex flex-wrap gap-2 justify-center">
                {assessment.questions.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrentQuestion(idx)}
                        className={`w-8 h-8 rounded-md text-xs font-medium transition-colors ${currentQuestion === idx
                                ? 'bg-primary text-primary-foreground'
                                : answers[idx]
                                    ? 'bg-primary/20 text-primary'
                                    : 'bg-secondary text-muted-foreground'
                            }`}
                    >
                        {idx + 1}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default AssessmentTaker;
