import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowLeft,
    MessageSquare,
    Send,
    Sparkles,
    MoreVertical,
    Maximize2,
    Minimize2,
    BookOpen,
    ChevronRight,
    ChevronLeft,
    X
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card } from '../components/ui/card';

const CourseViewer = () => {
    const [isChatOpen, setIsChatOpen] = useState(true);
    const [messages, setMessages] = useState([
        { role: 'ai', content: "Hi! I'm your AI tutor for this course. I've analyzed the PDF. Ask me anything about 'Thermodynamics'!" }
    ]);
    const [input, setInput] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = 12;

    const chatEndRef = useRef(null);

    const scrollToBottom = () => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        setMessages(prev => [...prev, { role: 'user', content: input }]);
        const userQuestion = input;
        setInput('');

        // Simulate AI response
        setTimeout(() => {
            setMessages(prev => [...prev, {
                role: 'ai',
                content: `Based on page ${currentPage}, the answer to "${userQuestion}" relates to the Second Law of Thermodynamics, which states that entropy always increases in an isolated system.`
            }]);
        }, 1000);
    };

    return (
        <div className="flex h-[calc(100vh-6rem)] gap-4 overflow-hidden">
            {/* Main Content Area (PDF Viewer Placeholder) */}
            <div className={`flex-1 flex flex-col bg-card border border-border/50 rounded-2xl overflow-hidden transition-all duration-300 ${isChatOpen ? 'mr-0' : 'mr-0'}`}>
                {/* Toolbar */}
                <div className="h-14 border-b border-border/50 flex items-center justify-between px-4 bg-secondary/20">
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                            <ArrowLeft className="w-4 h-4" />
                        </Button>
                        <h2 className="font-semibold text-sm md:text-base line-clamp-1">Physics 101: Chapter 4 - Thermodynamics.pdf</h2>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground mr-2">Page {currentPage} of {totalPages}</span>
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}>
                            <ChevronLeft className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}>
                            <ChevronRight className="w-4 h-4" />
                        </Button>
                        <div className="h-4 w-px bg-border mx-2"></div>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Maximize2 className="w-4 h-4" />
                        </Button>
                    </div>
                </div>

                {/* PDF Content Placeholder */}
                <div className="flex-1 bg-secondary/10 overflow-y-auto p-8 flex justify-center">
                    <div className="w-full max-w-3xl bg-white min-h-full shadow-lg rounded-sm p-12 text-black">
                        <h1 className="text-4xl font-bold mb-8">Chapter 4: Thermodynamics</h1>
                        <p className="text-lg leading-relaxed mb-6">
                            Thermodynamics is the branch of physics that deals with the relationships between heat and other forms of energy. In particular, it describes how thermal energy is converted to and from other forms of energy and how it affects matter.
                        </p>
                        <h2 className="text-2xl font-bold mb-4">4.1 The First Law</h2>
                        <p className="text-lg leading-relaxed mb-6">
                            The first law of thermodynamics applies the conservation of energy principle to systems where heat transfer and doing work are the methods of transferring energy into and out of the system.
                        </p>
                        <div className="p-6 bg-blue-50 border-l-4 border-blue-500 my-8">
                            <h3 className="font-bold text-blue-900 mb-2">Key Concept</h3>
                            <p className="text-blue-800">
                                ΔU = Q - W
                                <br />
                                Where ΔU is the change in internal energy, Q is heat added to the system, and W is work done by the system.
                            </p>
                        </div>
                        <p className="text-lg leading-relaxed">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                        </p>
                    </div>
                </div>
            </div>

            {/* AI Chat Sidebar */}
            <AnimatePresence>
                {isChatOpen && (
                    <motion.div
                        initial={{ width: 0, opacity: 0 }}
                        animate={{ width: 380, opacity: 1 }}
                        exit={{ width: 0, opacity: 0 }}
                        className="flex flex-col bg-card border border-border/50 rounded-2xl overflow-hidden shadow-xl"
                    >
                        {/* Chat Header */}
                        <div className="h-14 border-b border-border/50 flex items-center justify-between px-4 bg-primary/5">
                            <div className="flex items-center gap-2 text-primary font-semibold">
                                <Sparkles className="w-4 h-4" />
                                AI Tutor
                            </div>
                            <div className="flex items-center gap-1">
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                    <MoreVertical className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setIsChatOpen(false)}>
                                    <X className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-secondary/5">
                            {messages.map((msg, i) => (
                                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div
                                        className={`max-w-[85%] p-3 rounded-2xl text-sm ${msg.role === 'user'
                                                ? 'bg-primary text-primary-foreground rounded-tr-none'
                                                : 'bg-secondary border border-border/50 rounded-tl-none'
                                            }`}
                                    >
                                        {msg.content}
                                    </div>
                                </div>
                            ))}
                            <div ref={chatEndRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-4 border-t border-border/50 bg-card">
                            <form onSubmit={handleSend} className="relative">
                                <Input
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    placeholder="Ask a question about this page..."
                                    className="pr-12 bg-secondary/30 border-border/50 focus:bg-background"
                                />
                                <Button
                                    type="submit"
                                    size="icon"
                                    className="absolute right-1 top-1 h-8 w-8 bg-primary text-primary-foreground hover:bg-primary/90"
                                    disabled={!input.trim()}
                                >
                                    <Send className="w-4 h-4" />
                                </Button>
                            </form>
                            <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
                                {['Summarize page', 'Explain formula', 'Create quiz'].map(suggestion => (
                                    <button
                                        key={suggestion}
                                        onClick={() => setInput(suggestion)}
                                        className="whitespace-nowrap px-3 py-1 rounded-full bg-secondary text-xs font-medium text-muted-foreground hover:bg-secondary/80 transition-colors"
                                    >
                                        {suggestion}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Toggle Chat Button (When closed) */}
            {!isChatOpen && (
                <motion.button
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    onClick={() => setIsChatOpen(true)}
                    className="absolute bottom-6 right-6 h-14 w-14 bg-primary text-primary-foreground rounded-full shadow-lg flex items-center justify-center hover:bg-primary/90 transition-colors z-50"
                >
                    <MessageSquare className="w-6 h-6" />
                </motion.button>
            )}
        </div>
    );
};

export default CourseViewer;
