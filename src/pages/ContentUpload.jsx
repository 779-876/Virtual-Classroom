import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    UploadCloud,
    FileText,
    Video,
    X,
    CheckCircle,
    Loader2,
    Sparkles,
    Brain,
    File
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';

const ContentUpload = () => {
    const [dragActive, setDragActive] = useState(false);
    const [files, setFiles] = useState([]);
    const [uploading, setUploading] = useState(false);
    const [processing, setProcessing] = useState(false);
    const [generatedAssets, setGeneratedAssets] = useState([]);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFiles(e.dataTransfer.files);
        }
    };

    const handleChange = (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            handleFiles(e.target.files);
        }
    };

    const handleFiles = (fileList) => {
        const newFiles = Array.from(fileList).map(file => ({
            name: file.name,
            size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
            type: file.type.includes('pdf') ? 'pdf' : 'video',
            status: 'queued'
        }));
        setFiles([...files, ...newFiles]);
    };

    const removeFile = (index) => {
        const newFiles = [...files];
        newFiles.splice(index, 1);
        setFiles(newFiles);
    };

    const startUpload = () => {
        setUploading(true);
        // Simulate upload and processing
        setTimeout(() => {
            setUploading(false);
            setProcessing(true);

            // Simulate AI Generation
            setTimeout(() => {
                setProcessing(false);
                setFiles(files.map(f => ({ ...f, status: 'completed' })));
                setGeneratedAssets([
                    { type: 'Summary', icon: <FileText className="w-4 h-4" />, count: 1 },
                    { type: 'Flashcards', icon: <Sparkles className="w-4 h-4" />, count: 15 },
                    { type: 'Quiz Questions', icon: <Brain className="w-4 h-4" />, count: 10 },
                ]);
            }, 2500);
        }, 1500);
    };

    return (
        <div className="max-w-5xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-foreground">Upload Content</h1>
                <p className="text-muted-foreground mt-1">
                    Upload PDFs or videos. Our AI will automatically generate summaries, quizzes, and flashcards.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Upload Area */}
                <div className="lg:col-span-2 space-y-6">
                    <Card
                        className={`border-2 border-dashed transition-colors ${dragActive ? 'border-primary bg-primary/5' : 'border-border'
                            }`}
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                    >
                        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                            <div className="p-4 rounded-full bg-secondary mb-4">
                                <UploadCloud className="w-8 h-8 text-muted-foreground" />
                            </div>
                            <h3 className="text-lg font-semibold mb-1">Drag & Drop files here</h3>
                            <p className="text-sm text-muted-foreground mb-4">or click to browse from your computer</p>
                            <Input
                                type="file"
                                className="hidden"
                                id="file-upload"
                                multiple
                                onChange={handleChange}
                                accept=".pdf,.mp4,.mov"
                            />
                            <Button variant="outline" onClick={() => document.getElementById('file-upload').click()}>
                                Select Files
                            </Button>
                            <p className="text-xs text-muted-foreground mt-4">
                                Supported formats: PDF, MP4 (Max 500MB)
                            </p>
                        </CardContent>
                    </Card>

                    {/* File List */}
                    <AnimatePresence>
                        {files.length > 0 && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                className="space-y-3"
                            >
                                {files.map((file, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20 }}
                                        className="flex items-center justify-between p-4 bg-card border border-border/50 rounded-xl"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="p-2 bg-secondary rounded-lg">
                                                {file.type === 'pdf' ? <FileText className="w-5 h-5 text-blue-500" /> : <Video className="w-5 h-5 text-purple-500" />}
                                            </div>
                                            <div>
                                                <p className="font-medium text-foreground">{file.name}</p>
                                                <p className="text-xs text-muted-foreground">{file.size}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            {file.status === 'completed' ? (
                                                <span className="text-green-500 flex items-center gap-1 text-sm font-medium">
                                                    <CheckCircle className="w-4 h-4" /> Ready
                                                </span>
                                            ) : (
                                                <button onClick={() => removeFile(index)} className="text-muted-foreground hover:text-destructive transition-colors">
                                                    <X className="w-5 h-5" />
                                                </button>
                                            )}
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {files.length > 0 && !processing && !generatedAssets.length && (
                        <div className="flex justify-end">
                            <Button size="lg" onClick={startUpload} disabled={uploading}>
                                {uploading ? (
                                    <>
                                        <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Uploading...
                                    </>
                                ) : (
                                    <>
                                        <Sparkles className="w-4 h-4 mr-2" /> Generate AI Assets
                                    </>
                                )}
                            </Button>
                        </div>
                    )}
                </div>

                {/* AI Processing Status */}
                <div className="space-y-6">
                    <Card className="bg-secondary/30 border-none">
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center gap-2">
                                <Brain className="w-5 h-5 text-primary" />
                                AI Processing
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {processing ? (
                                <div className="text-center py-8">
                                    <div className="relative w-16 h-16 mx-auto mb-4">
                                        <div className="absolute inset-0 border-4 border-primary/20 rounded-full"></div>
                                        <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                                        <Sparkles className="absolute inset-0 m-auto w-6 h-6 text-primary animate-pulse" />
                                    </div>
                                    <h3 className="font-semibold text-foreground">Analyzing Content...</h3>
                                    <p className="text-sm text-muted-foreground mt-2">
                                        Extracting key concepts, generating quizzes, and creating summaries.
                                    </p>
                                </div>
                            ) : generatedAssets.length > 0 ? (
                                <div className="space-y-4">
                                    <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl flex items-center gap-3">
                                        <CheckCircle className="w-5 h-5 text-green-500" />
                                        <div>
                                            <p className="font-medium text-foreground">Processing Complete</p>
                                            <p className="text-xs text-muted-foreground">Your content is ready for students.</p>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Generated Assets</p>
                                        {generatedAssets.map((asset, i) => (
                                            <div key={i} className="flex items-center justify-between p-3 bg-background rounded-lg border border-border/50">
                                                <div className="flex items-center gap-3">
                                                    <div className="p-1.5 bg-primary/10 text-primary rounded-md">
                                                        {asset.icon}
                                                    </div>
                                                    <span className="text-sm font-medium">{asset.type}</span>
                                                </div>
                                                <span className="text-xs font-bold bg-secondary px-2 py-1 rounded-full">
                                                    {asset.count}
                                                </span>
                                            </div>
                                        ))}
                                    </div>

                                    <Button className="w-full" variant="outline">Review Generated Content</Button>
                                </div>
                            ) : (
                                <div className="text-center py-8 text-muted-foreground">
                                    <File className="w-12 h-12 mx-auto mb-3 opacity-20" />
                                    <p className="text-sm">Upload files to see AI magic happen.</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default ContentUpload;
