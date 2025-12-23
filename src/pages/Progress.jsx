import React from 'react';
import { motion } from 'framer-motion';
import {
    TrendingUp,
    Target,
    Award,
    Zap,
    ArrowUpRight,
    ArrowDownRight,
    CheckCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

const Progress = () => {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-foreground">Performance Analytics</h1>
                <p className="text-muted-foreground mt-1">Detailed insights into your academic journey.</p>
            </div>

            {/* Overview Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: "GPA", value: "3.8", trend: "+0.2", icon: <Award className="w-5 h-5" />, color: "text-purple-600", bg: "bg-purple-100" },
                    { label: "Class Rank", value: "Top 10%", trend: "Stable", icon: <Target className="w-5 h-5" />, color: "text-blue-600", bg: "bg-blue-100" },
                    { label: "Completion", value: "85%", trend: "+5%", icon: <CheckCircle className="w-5 h-5" />, color: "text-green-600", bg: "bg-green-100" },
                    { label: "Study Streak", value: "12 Days", trend: "Best", icon: <Zap className="w-5 h-5" />, color: "text-orange-600", bg: "bg-orange-100" }
                ].map((stat, i) => (
                    <Card key={i} className="border-border/50">
                        <CardContent className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div className={`p-2 rounded-lg ${stat.bg} ${stat.color}`}>
                                    {stat.icon}
                                </div>
                                <span className="text-xs font-medium bg-secondary px-2 py-1 rounded-full text-muted-foreground">
                                    {stat.trend}
                                </span>
                            </div>
                            <h3 className="text-2xl font-bold text-foreground">{stat.value}</h3>
                            <p className="text-sm text-muted-foreground">{stat.label}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Subject Performance */}
                <Card className="border-border/50">
                    <CardHeader>
                        <CardTitle>Subject Performance</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {[
                            { subject: "Physics", score: 92, avg: 85 },
                            { subject: "Calculus", score: 88, avg: 82 },
                            { subject: "History", score: 78, avg: 80 },
                            { subject: "Chemistry", score: 95, avg: 84 }
                        ].map((item, i) => (
                            <div key={i} className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="font-medium">{item.subject}</span>
                                    <span className="text-muted-foreground">{item.score}% (Avg: {item.avg}%)</span>
                                </div>
                                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${item.score}%` }}
                                        transition={{ duration: 1, delay: i * 0.1 }}
                                        className={`h-full rounded-full ${item.score >= 90 ? 'bg-green-500' :
                                                item.score >= 80 ? 'bg-blue-500' :
                                                    'bg-orange-500'
                                            }`}
                                    />
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                {/* Recent Grades */}
                <Card className="border-border/50">
                    <CardHeader>
                        <CardTitle>Recent Grades</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {[
                            { title: "Thermodynamics Quiz", grade: "A", score: "95/100", date: "Oct 24" },
                            { title: "Calculus Mid-Term", grade: "B+", score: "88/100", date: "Oct 20" },
                            { title: "History Essay", grade: "C+", score: "78/100", date: "Oct 15" },
                        ].map((grade, i) => (
                            <div key={i} className="flex items-center justify-between p-4 bg-secondary/20 rounded-xl">
                                <div>
                                    <h4 className="font-medium text-foreground">{grade.title}</h4>
                                    <p className="text-xs text-muted-foreground">{grade.date}</p>
                                </div>
                                <div className="text-right">
                                    <span className={`text-lg font-bold ${grade.grade.startsWith('A') ? 'text-green-600' :
                                            grade.grade.startsWith('B') ? 'text-blue-600' :
                                                'text-orange-600'
                                        }`}>{grade.grade}</span>
                                    <p className="text-xs text-muted-foreground">{grade.score}</p>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

// Helper icon component since CheckCircle is used but not imported in the map
const CheckCircle = ({ className }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
);

export default Progress;
