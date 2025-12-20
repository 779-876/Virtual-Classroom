import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Plus,
    Save,
    Trash2,
    GripVertical,
    Sparkles,
    CheckSquare,
    AlignLeft,
    Clock
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

const AssessmentBuilder = () => {
    const [title, setTitle] = useState('Untitled Assessment');
    const [questions, setQuestions] = useState([
        { id: 1, type: 'mcq', question: '', options: ['', '', '', ''], correct: 0 }
    ]);
    const [isGenerating, setIsGenerating] = useState(false);

    const addQuestion = (type) => {
        const newQ = type === 'mcq'
            ? { id: Date.now(), type: 'mcq', question: '', options: ['', '', '', ''], correct: 0 }
            : { id: Date.now(), type: 'text', question: '' };
        setQuestions([...questions, newQ]);
    };

    const removeQuestion = (id) => {
        setQuestions(questions.filter(q => q.id !== id));
    };

    const updateQuestion = (id, field, value) => {
        setQuestions(questions.map(q => q.id === id ? { ...q, [field]: value } : q));
    };

    const updateOption = (qId, optIndex, value) => {
        setQuestions(questions.map(q => {
            if (q.id === qId) {
                const newOptions = [...q.options];
                newOptions[optIndex] = value;
                return { ...q, options: newOptions };
            }
            return q;
        }));
    };

    const handleGenerate = () => {
        setIsGenerating(true);
        // Simulate AI delay
        setTimeout(() => {
            const aiQuestion = {
                id: Date.now(),
                type: 'mcq',
                question: 'What is the primary function of the mitochondria?',
                options: ['Energy Production', 'Protein Synthesis', 'Cell Division', 'Waste Removal'],
                correct: 0
            };
            setQuestions(prev => [...prev, aiQuestion]);
            setIsGenerating(false);
        }, 1500);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-20">
            {/* Header */}
            <div className="flex items-center justify-between sticky top-0 bg-background/95 backdrop-blur z-10 py-4 border-b border-border/50">
                <div>
                    <Input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="text-2xl font-bold border-none px-0 h-auto focus-visible:ring-0 bg-transparent"
                        placeholder="Assessment Title"
                    />
                    <p className="text-sm text-muted-foreground mt-1">Total Questions: {questions.length} • Est. Time: {questions.length * 2} mins</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" className="gap-2" onClick={handleGenerate} disabled={isGenerating}>
                        {isGenerating ? (
                            <Sparkles className="w-4 h-4 text-primary animate-spin" />
                        ) : (
                            <Sparkles className="w-4 h-4 text-primary" />
                        )}
                        {isGenerating ? 'Generating...' : 'Auto-Generate'}
                    </Button>
                    <Button className="gap-2">
                        <Save className="w-4 h-4" /> Save Assessment
                    </Button>
                </div>
            </div>

            {/* Questions List */}
            <div className="space-y-6">
                {questions.map((q, index) => (
                    <motion.div
                        key={q.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="group relative"
                    >
                        <div className="absolute -left-10 top-6 text-muted-foreground opacity-0 group-hover:opacity-100 cursor-grab active:cursor-grabbing p-2">
                            <GripVertical className="w-5 h-5" />
                        </div>

                        <Card className="border-border/50 group-hover:border-primary/50 transition-colors">
                            <CardContent className="p-6 space-y-4">
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1 space-y-4">
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="bg-secondary text-secondary-foreground text-xs font-bold px-2 py-1 rounded">Q{index + 1}</span>
                                            <span className="text-xs text-muted-foreground uppercase font-medium tracking-wider">
                                                {q.type === 'mcq' ? 'Multiple Choice' : 'Short Answer'}
                                            </span>
                                        </div>
                                        <Input
                                            value={q.question}
                                            onChange={(e) => updateQuestion(q.id, 'question', e.target.value)}
                                            placeholder="Enter your question here..."
                                            className="text-lg font-medium bg-secondary/20 border-transparent focus:bg-background focus:border-primary/50"
                                        />
                                    </div>
                                    <Button variant="ghost" size="icon" onClick={() => removeQuestion(q.id)} className="text-muted-foreground hover:text-destructive">
                                        <Trash2 className="w-4 h-4" />
                                    </Button>
                                </div>

                                {q.type === 'mcq' && (
                                    <div className="space-y-3 pl-4 border-l-2 border-border/50">
                                        {q.options.map((opt, i) => (
                                            <div key={i} className="flex items-center gap-3">
                                                <div
                                                    className={`w-4 h-4 rounded-full border flex items-center justify-center cursor-pointer ${q.correct === i ? 'border-primary bg-primary' : 'border-muted-foreground'
                                                        }`}
                                                    onClick={() => updateQuestion(q.id, 'correct', i)}
                                                >
                                                    {q.correct === i && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                                                </div>
                                                <Input
                                                    value={opt}
                                                    onChange={(e) => updateOption(q.id, i, e.target.value)}
                                                    placeholder={`Option ${i + 1}`}
                                                    className="h-9 bg-transparent border-border/50"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {q.type === 'text' && (
                                    <div className="pl-4 border-l-2 border-border/50">
                                        <div className="h-24 w-full rounded-md border border-dashed border-border bg-secondary/10 flex items-center justify-center text-muted-foreground text-sm">
                                            Student answer area
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {/* Add Question Bar */}
            <div className="flex justify-center gap-4 py-8 border-t border-dashed border-border">
                <Button variant="secondary" onClick={() => addQuestion('mcq')} className="gap-2">
                    <CheckSquare className="w-4 h-4" /> Add Multiple Choice
                </Button>
                <Button variant="secondary" onClick={() => addQuestion('text')} className="gap-2">
                    <AlignLeft className="w-4 h-4" /> Add Short Answer
                </Button>
            </div>
        </div>
    );
};

export default AssessmentBuilder;
