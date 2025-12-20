import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    HelpCircle,
    MessageCircle,
    FileText,
    ChevronDown,
    ChevronUp,
    Mail,
    ExternalLink
} from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

const HelpCenter = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [openFaq, setOpenFaq] = useState(null);

    const faqs = [
        {
            question: "How do I upload assignments?",
            answer: "Navigate to the 'Assignments' tab in your dashboard. Click on the 'Create Assignment' button, fill in the details, and attach any necessary files. Once done, click 'Publish' to make it visible to students."
        },
        {
            question: "Can I edit a submitted assessment?",
            answer: "Once an assessment is submitted, you cannot edit your answers. However, if you experienced a technical issue, you can request a retake from your instructor via the 'Assessments' page."
        },
        {
            question: "How does the AI Tutor work?",
            answer: "The AI Tutor analyzes your course materials (PDFs, videos) and can answer questions, generate summaries, and create practice quizzes based on that specific content. It's available in the Course Viewer."
        },
        {
            question: "Where can I find my attendance records?",
            answer: "Go to the 'Attendance' page from the sidebar. You'll see a summary of your attendance stats as well as a detailed history of every class session."
        },
        {
            question: "How do I join a live class?",
            answer: "Click on the 'Live Class' link in the sidebar. If a session is active, you'll be able to join immediately. Make sure your camera and microphone permissions are enabled."
        }
    ];

    const filteredFaqs = faqs.filter(faq =>
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="max-w-4xl mx-auto space-y-12 pb-10">
            {/* Hero Section */}
            <div className="text-center space-y-6 py-8">
                <h1 className="text-4xl font-bold text-foreground">How can we help you?</h1>
                <div className="max-w-xl mx-auto relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                        placeholder="Search for answers..."
                        className="pl-12 h-12 text-lg bg-background shadow-sm"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            {/* Quick Links */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="hover:shadow-md transition-all cursor-pointer border-border/50">
                    <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
                        <div className="p-4 bg-primary/10 rounded-full text-primary">
                            <FileText className="w-8 h-8" />
                        </div>
                        <h3 className="font-semibold text-lg">Documentation</h3>
                        <p className="text-sm text-muted-foreground">Detailed guides and API references for developers and advanced users.</p>
                        <Button variant="link" className="text-primary">View Docs <ExternalLink className="w-4 h-4 ml-1" /></Button>
                    </CardContent>
                </Card>
                <Card className="hover:shadow-md transition-all cursor-pointer border-border/50">
                    <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
                        <div className="p-4 bg-blue-100 rounded-full text-blue-600">
                            <MessageCircle className="w-8 h-8" />
                        </div>
                        <h3 className="font-semibold text-lg">Community Forum</h3>
                        <p className="text-sm text-muted-foreground">Connect with other students and teachers to share tips and tricks.</p>
                        <Button variant="link" className="text-blue-600">Visit Forum <ExternalLink className="w-4 h-4 ml-1" /></Button>
                    </CardContent>
                </Card>
                <Card className="hover:shadow-md transition-all cursor-pointer border-border/50">
                    <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
                        <div className="p-4 bg-green-100 rounded-full text-green-600">
                            <Mail className="w-8 h-8" />
                        </div>
                        <h3 className="font-semibold text-lg">Contact Support</h3>
                        <p className="text-sm text-muted-foreground">Need personalized help? Our support team is available 24/7.</p>
                        <Button variant="link" className="text-green-600">Email Us <ExternalLink className="w-4 h-4 ml-1" /></Button>
                    </CardContent>
                </Card>
            </div>

            {/* FAQs */}
            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-foreground">Frequently Asked Questions</h2>
                <div className="space-y-4">
                    {filteredFaqs.length > 0 ? (
                        filteredFaqs.map((faq, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <Card className="border-border/50 overflow-hidden">
                                    <button
                                        onClick={() => setOpenFaq(openFaq === index ? null : index)}
                                        className="w-full flex items-center justify-between p-6 text-left hover:bg-secondary/20 transition-colors"
                                    >
                                        <span className="font-medium text-lg">{faq.question}</span>
                                        {openFaq === index ? <ChevronUp className="w-5 h-5 text-muted-foreground" /> : <ChevronDown className="w-5 h-5 text-muted-foreground" />}
                                    </button>
                                    <AnimatePresence>
                                        {openFaq === index && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.2 }}
                                            >
                                                <div className="px-6 pb-6 text-muted-foreground leading-relaxed border-t border-border/50 pt-4">
                                                    {faq.answer}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </Card>
                            </motion.div>
                        ))
                    ) : (
                        <div className="text-center py-12 text-muted-foreground">
                            <HelpCircle className="w-12 h-12 mx-auto mb-4 opacity-20" />
                            <p>No results found for "{searchQuery}". Try a different keyword.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Contact Form */}
            <Card className="bg-secondary/30 border-none">
                <CardContent className="p-8 flex flex-col md:flex-row items-center gap-8">
                    <div className="flex-1 space-y-4">
                        <h3 className="text-2xl font-bold">Still need help?</h3>
                        <p className="text-muted-foreground">
                            Can't find the answer you're looking for? Send us a message and we'll get back to you as soon as possible.
                        </p>
                        <div className="flex gap-4">
                            <Button>Send Message</Button>
                            <Button variant="outline">Schedule Call</Button>
                        </div>
                    </div>
                    <div className="w-full md:w-1/3">
                        <img
                            src="https://illustrations.popsy.co/amber/customer-support.svg"
                            alt="Support"
                            className="w-full h-auto opacity-80"
                        />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default HelpCenter;
