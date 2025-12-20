import React from 'react';
import { motion } from 'framer-motion';
import {
    BookOpen,
    Brain,
    BarChart3,
    Users,
    FileText,
    CheckCircle2,
    ArrowRight,
    Zap,
    ShieldAlert,
    GraduationCap
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import Navbar from '../components/Navbar';

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden w-full">
                {/* Background Gradients */}
                <div className="absolute inset-0 -z-10 bg-background">
                    <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
                    <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]"></div>
                </div>

                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={staggerContainer}
                            className="text-left z-10"
                        >
                            <motion.div variants={fadeInUp} className="inline-flex items-center rounded-full border border-primary/20 bg-secondary/50 px-4 py-1.5 text-sm font-medium text-primary mb-8 backdrop-blur-sm shadow-sm">
                                <Zap className="w-4 h-4 mr-2 fill-primary" />
                                <span>The Future of Classroom Management</span>
                            </motion.div>
                            
                            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground mb-6 leading-[1.1]">
                                Transform Content into <br className="hidden lg:block"/>
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-600 relative">
                                    Active Learning
                                    <svg className="absolute -bottom-2 left-0 w-full h-3 text-primary/30 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                                        <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                                    </svg>
                                </span>
                            </motion.h1>
                            
                            <motion.p variants={fadeInUp} className="text-xl text-muted-foreground mb-10 max-w-xl leading-relaxed">
                                Upload PDFs and videos, and let our GenAI act as an on-demand tutor, evaluator, and insight generator. No more scattered tools.
                            </motion.p>
                            
                            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-start gap-4">
                                <Button size="lg" className="h-14 px-8 text-lg bg-primary hover:bg-primary/90 text-white shadow-xl shadow-primary/25 rounded-full w-full sm:w-auto transition-all hover:scale-105">
                                    Start Teaching Smarter
                                    <ArrowRight className="ml-2 w-5 h-5" />
                                </Button>
                                <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-2 border-primary/10 hover:bg-secondary/50 hover:border-primary/30 text-foreground rounded-full w-full sm:w-auto transition-all">
                                    View Live Demo
                                </Button>
                            </motion.div>

                            <motion.div variants={fadeInUp} className="mt-12 flex items-center gap-4 text-sm text-muted-foreground">
                                <div className="flex -space-x-3">
                                    {[1, 2, 3, 4].map((i) => (
                                        <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-secondary flex items-center justify-center overflow-hidden">
                                           <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="User" />
                                        </div>
                                    ))}
                                </div>
                                <div>
                                    <span className="font-bold text-foreground">1,000+</span> Teachers joined this week
                                </div>
                            </motion.div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="relative lg:h-[600px] flex items-center justify-center"
                        >
                            <div className="relative w-full aspect-square max-w-[600px]">
                                {/* Abstract Shapes Background */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
                                <div className="absolute top-0 -right-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
                                <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>

                                {/* Floating Cards */}
                                <div className="absolute inset-0 z-10">
                                    <motion.div 
                                        animate={{ y: [0, -20, 0] }}
                                        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                                        className="absolute top-10 right-10 p-4 bg-card rounded-2xl shadow-2xl border border-border/50 w-64 backdrop-blur-xl"
                                    >
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="p-2 bg-green-100 rounded-lg text-green-600">
                                                <CheckCircle2 className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <div className="font-bold text-sm">Quiz Generated</div>
                                                <div className="text-xs text-muted-foreground">Just now</div>
                                            </div>
                                        </div>
                                        <div className="h-2 bg-secondary rounded-full w-full overflow-hidden">
                                            <div className="h-full bg-green-500 w-[90%]"></div>
                                        </div>
                                    </motion.div>

                                    <motion.div 
                                        animate={{ y: [0, 20, 0] }}
                                        transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 1 }}
                                        className="absolute bottom-20 left-10 p-5 bg-card rounded-2xl shadow-2xl border border-border/50 max-w-[280px] backdrop-blur-xl"
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="p-2 bg-blue-100 rounded-lg text-blue-600 shrink-0">
                                                <Brain className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <div className="font-bold text-sm mb-1">AI Analysis</div>
                                                <p className="text-xs text-muted-foreground leading-relaxed">
                                                    "Class performance in Thermodynamics dropped by 15%. Specialized flashcards recommended."
                                                </p>
                                            </div>
                                        </div>
                                    </motion.div>

                                    <motion.div 
                                        animate={{ scale: [1, 1.05, 1] }}
                                        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-br from-primary to-emerald-600 rounded-3xl shadow-2xl flex items-center justify-center border-4 border-white transform rotate-6"
                                    >
                                        <div className="text-center text-white p-6">
                                            <div className="text-6xl font-black mb-2">A+</div>
                                            <div className="text-lg font-medium opacity-90">Student Engagement</div>
                                            <div className="mt-4 flex justify-center gap-1">
                                                {[1,2,3,4,5].map(star => <div key={star} className="w-2 h-2 rounded-full bg-white"></div>)}
                                            </div>
                                        </div>
                                    </motion.div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Problem vs Solution Section */}
            <section className="py-20 bg-secondary/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeInUp}
                        >
                            <h2 className="text-3xl font-bold mb-6">Stop Juggling Scattered Tools</h2>
                            <p className="text-muted-foreground mb-8 text-lg">
                                Traditional learning management is fragmented. Teachers struggle with manual grading, while students get lost in PDFs and WhatsApp groups.
                            </p>
                            <ul className="space-y-4">
                                {[
                                    "No more manual attendance tracking",
                                    "End the chaos of WhatsApp doubts",
                                    "Stop creating quizzes from scratch",
                                    "Eliminate delayed feedback loops"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center text-foreground/80">
                                        <div className="bg-destructive/10 p-1 rounded-full mr-3 text-destructive">
                                            <XIcon className="w-4 h-4" />
                                        </div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeInUp}
                            className="relative"
                        >
                            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-2xl blur-xl transform rotate-3"></div>
                            <Card className="relative bg-card border-border/50 shadow-2xl">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <Zap className="text-primary w-5 h-5" />
                                        The Intelligent Way
                                    </CardTitle>
                                    <CardDescription>Everything in one unified flow</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center gap-4 p-3 bg-secondary/30 rounded-lg">
                                        <div className="bg-primary/20 p-2 rounded-md text-primary">
                                            <FileText className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="font-medium">Smart Content</p>
                                            <p className="text-sm text-muted-foreground">PDFs become interactive lessons</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 p-3 bg-secondary/30 rounded-lg">
                                        <div className="bg-accent/20 p-2 rounded-md text-accent-foreground">
                                            <Brain className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="font-medium">AI Tutor</p>
                                            <p className="text-sm text-muted-foreground">Instant doubt resolution</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 p-3 bg-secondary/30 rounded-lg">
                                        <div className="bg-primary/20 p-2 rounded-md text-primary">
                                            <BarChart3 className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="font-medium">Deep Insights</p>
                                            <p className="text-sm text-muted-foreground">Predict academic risk early</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Key Features Grid */}
            <section id="features" className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">More Than Just an LMS</h2>
                        <p className="text-muted-foreground text-lg">
                            We don't just store files. We transform them into structured learning assets using advanced GenAI.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
                            <FeatureCard key={index} feature={feature} index={index} />
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section id="how-it-works" className="py-24 bg-foreground text-background relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                    <div className="absolute right-0 top-0 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
                    <div className="absolute left-0 bottom-0 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center text-white">How It Works</h2>

                    <div className="grid md:grid-cols-4 gap-8">
                        {[
                            { step: "01", title: "Upload", desc: "Teacher uploads PDFs, videos, or docs." },
                            { step: "02", title: "Transform", desc: "AI extracts text, creates summaries & quizzes." },
                            { step: "03", title: "Engage", desc: "Students learn, ask AI doubts, and submit work." },
                            { step: "04", title: "Insight", desc: "System tracks performance and flags risks." }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="relative p-6 border border-white/10 rounded-2xl bg-white/5 backdrop-blur-sm"
                            >
                                <div className="text-5xl font-bold text-white/10 mb-4">{item.step}</div>
                                <h3 className="text-xl font-bold mb-2 text-primary-foreground">{item.title}</h3>
                                <p className="text-white/60">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-primary rounded-3xl p-8 md:p-16 text-center text-primary-foreground relative overflow-hidden shadow-2xl">
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                        <div className="relative z-10">
                            <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to upgrade your classroom?</h2>
                            <p className="text-primary-foreground/80 text-lg mb-10 max-w-2xl mx-auto">
                                Join the institutions that are moving from passive file storage to active, intelligent learning.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Button size="lg" variant="secondary" className="text-primary font-bold h-14 px-8 rounded-full">
                                    Get Started for Free
                                </Button>
                                <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 h-14 px-8 rounded-full">
                                    Schedule a Demo
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-secondary/30 py-12 border-t border-border">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center space-x-2">
                        <BookOpen className="h-6 w-6 text-primary" />
                        <span className="text-xl font-bold text-foreground">EduGenius</span>
                    </div>
                    <div className="text-muted-foreground text-sm">
                        © 2024 EduGenius. All rights reserved.
                    </div>
                    <div className="flex gap-6">
                        <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Privacy</a>
                        <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Terms</a>
                        <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Contact</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

const FeatureCard = ({ feature, index }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 }}
        className="group p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
    >
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${feature.colorClass}`}>
            {feature.icon}
        </div>
        <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{feature.title}</h3>
        <p className="text-muted-foreground">{feature.description}</p>
    </motion.div>
);

const XIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M18 6 6 18" /><path d="m6 6 12 12" />
    </svg>
);

const features = [
    {
        title: "Content Management",
        description: "Upload PDFs and videos. The system extracts text, creates summaries, chapters, and flashcards automatically.",
        icon: <FileText className="w-6 h-6" />,
        colorClass: "bg-blue-100 text-blue-600"
    },
    {
        title: "AI Doubt Resolution",
        description: "Students ask questions and get instant, accurate answers based ONLY on your uploaded content.",
        icon: <Brain className="w-6 h-6" />,
        colorClass: "bg-purple-100 text-purple-600"
    },
    {
        title: "Smart Assignments",
        description: "Auto-generate assignments. AI gives structured feedback and highlights weak points for students.",
        icon: <CheckCircle2 className="w-6 h-6" />,
        colorClass: "bg-green-100 text-green-600"
    },
    {
        title: "Diagnostic Assessments",
        description: "Timed tests where AI analyzes difficulty alignment and topic-wise skills, not just scores.",
        icon: <GraduationCap className="w-6 h-6" />,
        colorClass: "bg-orange-100 text-orange-600"
    },
    {
        title: "Attendance Intelligence",
        description: "Correlate attendance with assessment decline and drop-off behavior to flag risks early.",
        icon: <Users className="w-6 h-6" />,
        colorClass: "bg-pink-100 text-pink-600"
    },
    {
        title: "Unified Dashboard",
        description: "Real-time insights like 'Physics score dropped 12% because of Chapter 4' for actionable clarity.",
        icon: <BarChart3 className="w-6 h-6" />,
        colorClass: "bg-teal-100 text-teal-600"
    }
];

export default LandingPage;
