import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
  X,
  Send
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { ScrollArea } from "../components/ui/scroll-area";

const LiveClass = () => {
  const [isMuted, setIsMuted] = useState(true);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [handRaised, setHandRaised] = useState(false);
  const [showChat, setShowChat] = useState(true);
  const [showStudentsList, setShowStudentsList] = useState(false);
  const [classEnded, setClassEnded] = useState(false);

  const students = [
    "Alex Johnson",
    "Sarah Smith",
    "Student 3",
    "Student 4",
    "Student 5",
    "Student 6"
  ];

  const totalStudents = students.length + 1;

  const [messages, setMessages] = useState([
    {
      sender: "System",
      text: "Welcome to Physics 101: Thermodynamics Live Session"
    }
  ]);

  // 🆕 chat input
  const [chatInput, setChatInput] = useState("");

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    setMessages((prev) => [
      ...prev,
      { sender: "Me", text: chatInput }
    ]);
    setChatInput("");
  };

  if (classEnded) {
    return (
      <div className="h-[calc(100vh-14rem)] flex items-center justify-center bg-zinc-950 text-white text-lg">
        Class Ended ❌
      </div>
    );
  }

  return (
    <div className="relative flex h-[calc(100vh-14rem)] bg-zinc-950 rounded-xl overflow-hidden border border-zinc-800">

      {/* ================= VIDEO SECTION ================= */}
      <div className="flex-1 relative group">
        <div className="h-full flex items-center justify-center p-4">
          <div className="relative w-full h-full max-w-6xl bg-black rounded-xl overflow-hidden">

            {/* JOINED COUNT */}
            <button
              onClick={() => setShowStudentsList(true)}
              className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full text-xs text-white flex items-center gap-2 border border-white/10"
            >
              <Users className="w-4 h-4" />
              {totalStudents} Joined
            </button>

            <img
              src="https://images.unsplash.com/photo-1544717305-2782549b5136?w=1200"
              alt="Teacher"
              className={`w-full h-full object-contain transition-opacity ${
                isVideoOff ? "opacity-20" : "opacity-100"
              }`}
            />

            {handRaised && (
              <div className="absolute top-4 right-4 bg-yellow-500/20 text-yellow-300 px-3 py-1 rounded-full text-xs border border-yellow-500/30">
                ✋ Hand Raised
              </div>
            )}

            {/* CONTROLS */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 bg-zinc-900/80 backdrop-blur-md p-2 rounded-xl border border-zinc-700 opacity-0 group-hover:opacity-100 transition-all">

              <Button size="icon" variant={isMuted ? "destructive" : "secondary"} onClick={() => setIsMuted(!isMuted)}>
                {isMuted ? <MicOff /> : <Mic />}
              </Button>

              <Button size="icon" variant={isVideoOff ? "destructive" : "secondary"} onClick={() => setIsVideoOff(!isVideoOff)}>
                {isVideoOff ? <VideoOff /> : <Video />}
              </Button>

              <Button size="icon" variant="ghost" onClick={() => setHandRaised(!handRaised)}
                className={handRaised ? "bg-yellow-500/20 text-yellow-400" : ""}>
                <Hand />
              </Button>

              <Button size="icon" variant="ghost">
                <Share />
              </Button>

              <Button size="icon" variant="destructive" onClick={() => setClassEnded(true)}>
                <PhoneOff />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* ================= AI LIVE CHAT ================= */}
      <AnimatePresence>
        {showChat && (
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 300 }}
            exit={{ width: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-zinc-900 border-l border-zinc-800 flex flex-col"
          >
            {/* Header */}
            <div className="h-14 px-4 border-b border-zinc-800 flex items-center justify-between">
              <div className="text-sm font-semibold text-white">
                AI Live Chat <span className="text-xs text-zinc-400 ml-1">Live</span>
              </div>
              <button onClick={() => setShowChat(false)}>
                <X className="w-4 h-4 text-zinc-400 hover:text-white" />
              </button>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              {messages.map((m, i) => (
                <div key={i} className="mb-3">
                  <div className="text-xs text-zinc-400 mb-1">{m.sender}</div>
                  <div className="bg-zinc-800 text-zinc-200 px-3 py-2 rounded-lg text-sm">
                    {m.text}
                  </div>
                </div>
              ))}
            </ScrollArea>

            {/* Input + Send */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-zinc-800 flex gap-2">
              <Input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask AI or type a message..."
                className="bg-zinc-800 border-zinc-700 text-white"
              />
              <Button type="submit" size="icon">
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CHAT TOGGLE */}
      <button
        onClick={() => setShowChat((prev) => !prev)}
        className="absolute top-1/2 right-2 -translate-y-1/2 z-50 bg-zinc-800 p-2 rounded-full"
      >
        <MessageSquare className="w-4 h-4" />
      </button>

      {/* STUDENTS LIST */}
      <AnimatePresence>
        {showStudentsList && (
          <motion.div className="absolute inset-0 bg-black/60 flex items-center justify-center z-50">
            <div className="w-80 bg-zinc-900 rounded-xl p-4">
              <div className="flex justify-between mb-3">
                <h3 className="text-sm text-white">
                  Students Joined ({totalStudents})
                </h3>
                <button onClick={() => setShowStudentsList(false)}>
                  <X className="w-4 h-4 text-zinc-400" />
                </button>
              </div>
              <ScrollArea className="h-56">
                <ul className="space-y-2">
                  <li className="text-xs text-zinc-300">👨‍🏫 Teacher</li>
                  {students.map((s, i) => (
                    <li key={i} className="text-xs bg-zinc-800 px-3 py-2 rounded-lg text-zinc-300">
                      {s}
                    </li>
                  ))}
                </ul>
              </ScrollArea>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LiveClass;
