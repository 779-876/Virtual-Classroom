import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Mic,
    MicOff,
    Video,
    VideoOff,
    PhoneOff,
    MessageSquare,
    Users,
    Hand,
    Share,
    MoreVertical,
    Send,
    Smile,
    Layout
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { ScrollArea } from '../components/ui/scroll-area';

const LiveClass = () => {
    const [isMuted, setIsMuted] = useState(false);
    const [isVideoOff, setIsVideoOff] = useState(false);
    const [showChat, setShowChat] = useState(true);
    const [messages, setMessages] = useState([
        { sender: 'System', text: 'Welcome to Physics 101: Thermodynamics Live Session', type: 'system' },
        { sender: 'Alex Johnson', text: 'Good morning Professor!', type: 'user', avatar: 'AJ' },
        { sender: 'Sarah Smith', text: 'Can you explain the Carnot cycle again?', type: 'user', avatar: 'SS' },
    ]);
    const [inputMessage, setInputMessage] = useState('');

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!inputMessage.trim()) return;
        setMessages([...messages, { sender: 'Me', text: inputMessage, type: 'me', avatar: 'ME' }]);
        setInputMessage('');
    };

    return (
        <div className="flex flex-col lg:flex-row h-[calc(100vh-8.5rem)] w-full bg-zinc-950 rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl">
            {/* Left Portion: Video area and Strip */}
            <div className="flex-1 flex flex-col min-w-0 min-h-0 bg-zinc-950 relative">

                {/* Main Video Area */}
                <div className="flex-1 relative p-2 md:p-4 flex items-center justify-center min-h-0">
                    <div className="w-full h-full max-w-6xl mx-auto bg-zinc-900 rounded-xl overflow-hidden shadow-2xl border border-zinc-800 relative group">
                        {/* Video Feed */}
                        <img
                            src="https://images.unsplash.com/photo-1544717305-2782549b5136?w=1200&auto=format&fit=crop&q=80"
                            alt="Professor"
                            className="w-full h-full object-contain bg-black opacity-90"
                        />

                        {/* Presenter Badge */}
                        <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full text-white text-xs md:text-sm font-medium flex items-center gap-2 border border-white/10">
                            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                            Dr. Robert Langdon
                        </div>

                        {/* Floating Interaction Bar */}
                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 md:gap-3 bg-zinc-950/80 backdrop-blur-xl p-2 rounded-2xl border border-white/10 transition-all duration-300 hover:scale-105 hover:bg-zinc-950/95 shadow-xl z-10 opacity-0 group-hover:opacity-100">
                            <Button
                                variant={isMuted ? "destructive" : "secondary"}
                                size="icon"
                                className="rounded-full h-10 w-10 md:h-12 md:w-12 transition-all border border-white/5"
                                onClick={() => setIsMuted(!isMuted)}
                            >
                                {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                            </Button>
                            <Button
                                variant={isVideoOff ? "destructive" : "secondary"}
                                size="icon"
                                className="rounded-full h-10 w-10 md:h-12 md:w-12 transition-all border border-white/5"
                                onClick={() => setIsVideoOff(!isVideoOff)}
                            >
                                {isVideoOff ? <VideoOff className="w-5 h-5" /> : <Video className="w-5 h-5" />}
                            </Button>
                            <div className="w-px h-8 bg-white/10 mx-1"></div>
                            <Button variant="ghost" size="icon" className="rounded-full h-10 w-10 md:h-12 md:w-12 text-zinc-400 hover:text-white hover:bg-white/10">
                                <Hand className="w-5 h-5" />
                            </Button>
                            <Button variant="ghost" size="icon" className="rounded-full h-10 w-10 md:h-12 md:w-12 text-zinc-400 hover:text-white hover:bg-white/10">
                                <Share className="w-5 h-5" />
                            </Button>
                            <Button variant="destructive" size="icon" className="rounded-full h-10 w-auto px-4 md:px-6 font-medium bg-red-600 hover:bg-red-700 ml-1">
                                <PhoneOff className="w-5 h-5 md:mr-2" /> <span className="hidden md:inline">Leave</span>
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Participant Strip - Fixed height */}
                <div className="h-24 md:h-28 px-4 pb-4 bg-zinc-950 shrink-0">
                    <div className="h-full flex gap-3 overflow-x-auto snap-x scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent items-center">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <div key={i} className="flex-shrink-0 w-32 md:w-44 h-full bg-zinc-900 rounded-lg overflow-hidden relative border border-white/5 snap-start shadow-sm group cursor-pointer hover:border-primary/50 transition-colors">
                                <div className="absolute inset-0 flex items-center justify-center bg-zinc-800/50">
                                    <div className="w-8 h-8 rounded-full bg-zinc-700 flex items-center justify-center text-xs text-zinc-400">
                                        S{i}
                                    </div>
                                </div>
                                <div className="absolute bottom-1 left-2 text-[10px] text-zinc-400 font-medium truncate max-w-[80%]">
                                    Student {i}
                                </div>
                                <div className="absolute top-1 right-1">
                                    <MicOff className="w-3 h-3 text-red-500/70" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Chat Toggle (Floating) - Only visible when chat is closed */}
                <AnimatePresence>
                    {!showChat && (
                        <motion.button
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            onClick={() => setShowChat(true)}
                            className="absolute top-4 right-4 z-20 bg-zinc-800 hover:bg-zinc-700 text-white p-2.5 rounded-full shadow-lg border border-zinc-700 transition-colors"
                        >
                            <MessageSquare className="w-5 h-5" />
                        </motion.button>
                    )}
                </AnimatePresence>
            </div>

            {/* Right Sidebar - Chat & Participants */}
            <AnimatePresence mode="popLayout">
                {showChat && (
                    <motion.div
                        initial={{ width: 0, opacity: 0 }}
                        animate={{ width: 320, opacity: 1 }}
                        exit={{ width: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="bg-zinc-900 border-l border-zinc-800 flex flex-col h-full shrink-0 relative overflow-hidden"
                    >
                        {/* Chat Header */}
                        <div className="h-14 border-b border-zinc-800 flex items-center justify-between px-4 bg-zinc-900 shrink-0">
                            <div className="flex items-center gap-2">
                                <span className="font-semibold text-zinc-200 text-sm">Class Chat</span>
                                <span className="px-1.5 py-0.5 rounded bg-zinc-800 text-[10px] text-zinc-400 border border-zinc-700">Live</span>
                            </div>
                            <div className="flex gap-1">
                                <Button variant="ghost" size="icon" className="h-7 w-7 text-zinc-400 hover:text-white hover:bg-zinc-800">
                                    <Users className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="icon" className="h-7 w-7 text-zinc-400 hover:text-white hover:bg-zinc-800" onClick={() => setShowChat(false)}>
                                    <Layout className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>

                        {/* Messages Area */}
                        <ScrollArea className="flex-1 p-4 bg-zinc-900/50">
                            <div className="space-y-4">
                                {messages.map((msg, i) => (
                                    <div key={i} className={`flex flex-col ${msg.type === 'me' ? 'items-end' : 'items-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
                                        {msg.type !== 'system' && (
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="text-[10px] font-medium text-zinc-500">{msg.sender}</span>
                                            </div>
                                        )}
                                        <div className={`px-3 py-2 rounded-xl text-xs sm:text-sm max-w-[90%] shadow-sm ${msg.type === 'system' ? 'bg-zinc-800/50 border border-zinc-800 text-center w-full text-zinc-400 italic py-1' :
                                            msg.type === 'me' ? 'bg-primary text-primary-foreground rounded-br-sm' :
                                                'bg-zinc-800 text-zinc-300 rounded-bl-sm border border-zinc-700/50'
                                            }`}>
                                            {msg.text}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </ScrollArea>

                        {/* Input Area */}
                        <div className="p-3 border-t border-zinc-800 bg-zinc-900 shrink-0">
                            <form onSubmit={handleSendMessage} className="flex gap-2">
                                <Input
                                    value={inputMessage}
                                    onChange={(e) => setInputMessage(e.target.value)}
                                    placeholder="Type a message..."
                                    className="bg-zinc-800 border-zinc-700 text-zinc-200 focus-visible:ring-zinc-600 focus-visible:ring-offset-0 placeholder:text-zinc-600 h-9 text-xs"
                                />
                                <Button type="submit" size="icon" className="shrink-0 h-9 w-9 bg-primary hover:bg-primary/90 text-primary-foreground">
                                    <Send className="w-4 h-4" />
                                </Button>
                            </form>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default LiveClass;
