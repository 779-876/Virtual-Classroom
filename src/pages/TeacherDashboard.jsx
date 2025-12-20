import React from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  MoreVertical,
  ArrowUpRight,
  Brain
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../components/ui/dialog";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

const TeacherDashboard = () => {
  const [isUploadOpen, setIsUploadOpen] = React.useState(false);
  const [isAssessmentsOpen, setIsAssessmentsOpen] = React.useState(false);
  const [isImpactedOpen, setIsImpactedOpen] = React.useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <React.Fragment>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-8"
      >
        {/* Welcome Section */}
        <motion.div variants={itemVariants} className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Welcome back, Professor</h1>
          <p className="text-muted-foreground mt-1">Here's what's happening in your classrooms today.</p>
        </motion.div>

        {/* AI Insight Banner */}
        <motion.div variants={itemVariants} className="mb-8">
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-2xl p-6 flex items-start gap-4">
            <div className="bg-primary/20 p-3 rounded-xl">
              <Brain className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                AI Insight: Academic Risk Detected
                <span className="px-2 py-0.5 rounded-full bg-destructive/10 text-destructive text-xs font-medium">High Priority</span>
              </h3>
              <p className="text-muted-foreground mt-1">
                Three students in <span className="font-medium text-foreground">Physics 101</span> have missed assignments for two consecutive weeks. This correlates with a 15% drop in their quiz scores.
              </p>
              <Button onClick={() => setIsImpactedOpen(true)} variant="link" className="px-0 text-primary mt-2 h-auto font-semibold flex items-center gap-1">
                View Impacted Students <ArrowUpRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Avg Attendance"
            value="92%"
            trend="+2.5%"
            trendUp={true}
            icon={<CheckCircle className="h-5 w-5 text-green-500" />}
          />
          <StatCard
            title="Assignments Due"
            value="12"
            subtitle="Next 48 Hours"
            icon={<Clock className="h-5 w-5 text-orange-500" />}
          />
          <StatCard
            title="Class Performance"
            value="B+"
            trend="+5%"
            trendUp={true}
            icon={<TrendingUp className="h-5 w-5 text-blue-500" />}
          />
          <StatCard
            title="At Risk Students"
            value="4"
            trend="Action Needed"
            trendUp={false}
            icon={<AlertTriangle className="h-5 w-5 text-destructive" />}
            alert={true}
          />
        </motion.div>

        {/* Content & Activity Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Activity */}
          <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-foreground">Recent Activity</h2>
              <Button variant="ghost" size="sm">View All</Button>
            </div>

            <Card className="border-border/50 shadow-sm">
              <CardContent className="p-0">
                {[
                  { title: "Physics Chapter 4 Summary Generated", time: "2 hours ago", type: "content", icon: <Brain className="h-4 w-4" /> },
                  { title: "Assignment 'Thermodynamics' Graded", time: "4 hours ago", type: "grade", icon: <CheckCircle className="h-4 w-4" /> },
                  { title: "New Doubt: 'Explain Quantum Entanglement'", time: "5 hours ago", type: "doubt", icon: <AlertTriangle className="h-4 w-4" /> },
                ].map((item, i) => (
                  <div key={i} className="flex items-center p-4 border-b border-border/50 last:border-0 hover:bg-secondary/20 transition-colors">
                    <div className={`h-10 w-10 rounded-full flex items-center justify-center mr-4 ${item.type === 'content' ? 'bg-blue-100 text-blue-600' :
                      item.type === 'grade' ? 'bg-green-100 text-green-600' :
                        'bg-orange-100 text-orange-600'
                      }`}>
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-foreground">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.time}</p>
                    </div>
                    <Button variant="ghost" size="icon" className="text-muted-foreground">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Quick Actions / Upload */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h2 className="text-xl font-bold text-foreground">Quick Actions</h2>
            <Card className="bg-primary text-primary-foreground border-none shadow-lg shadow-primary/20">
              <CardHeader>
                <CardTitle className="text-lg">Upload New Content</CardTitle>
                <CardDescription className="text-primary-foreground/80">
                  Drag & drop PDFs or videos to generate intelligent learning assets.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button onClick={() => setIsUploadOpen(true)} variant="secondary" className="w-full font-semibold text-primary">
                  Upload Material
                </Button>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">Upcoming Assessments</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => setIsAssessmentsOpen(true)} className="h-8 px-2">View All</Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { name: "Mid-Term Physics", date: "Tomorrow, 10:00 AM" },
                  { name: "Chemistry Lab Quiz", date: "Oct 24, 2:00 PM" }
                ].map((test, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                    <div>
                      <p className="font-medium text-sm">{test.name}</p>
                      <p className="text-xs text-muted-foreground">{test.date}</p>
                    </div>
                    <Button size="sm" variant="outline" className="h-8">View</Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.div>

      {/* Upload Dialog */}
      <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Upload Learning Material</DialogTitle>
            <DialogDescription>
              Supported types: PDF, MP4, PPTX. AI will automatically generate notes and quizzes.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="flex items-center gap-4 border-2 border-dashed border-input p-6 rounded-lg justify-center flex-col hover:bg-secondary/10 transition-colors cursor-pointer">
              <div className="p-4 bg-primary/10 rounded-full text-primary">
                <ArrowUpRight className="w-6 h-6 rotate-45" /> {/* Using generic icon as Upload */}
              </div>
              <div className="text-center">
                <p className="font-medium">Click to upload or drag and drop</p>
                <p className="text-xs text-muted-foreground mt-1">Max file size 50 MB</p>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Material Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="lecture">Lecture Notes</SelectItem>
                  <SelectItem value="assignment">Assignment</SelectItem>
                  <SelectItem value="ref">Reference Book</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsUploadOpen(false)}>Cancel</Button>
            <Button onClick={() => setIsUploadOpen(false)}>Upload & Process</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Impacted Students Dialog */}
      <Dialog open={isImpactedOpen} onOpenChange={setIsImpactedOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-destructive" /> Students At Risk
            </DialogTitle>
            <DialogDescription>Based on recent attendance and assignment performance in Physics 101.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex items-center justify-between p-3 border rounded-lg bg-card">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center font-bold text-muted-foreground">
                    S{i}
                  </div>
                  <div>
                    <p className="font-semibold">Student {i}</p>
                    <p className="text-xs text-destructive flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" /> 3 Missed Assignments
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">View Profile</Button>
                  <Button size="sm">Message</Button>
                </div>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Upcoming Assessments Dialog */}
      <Dialog open={isAssessmentsOpen} onOpenChange={setIsAssessmentsOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Scheduled Assessments</DialogTitle>
          </DialogHeader>
          <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-1">
            {[
              { name: "Mid-Term Physics", date: "Tomorrow, 10:00 AM", status: "Ready" },
              { name: "Chemistry Lab Quiz", date: "Oct 24, 2:00 PM", status: "Drafting" },
              { name: "Calculus Pop Quiz", date: "Oct 26, 9:00 AM", status: "Scheduled" }
            ].map((test, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-secondary/20 rounded-lg">
                <div>
                  <p className="font-medium">{test.name}</p>
                  <p className="text-xs text-muted-foreground">{test.date}</p>
                </div>
                <span className="text-xs font-medium px-2 py-1 bg-background border rounded-md">{test.status}</span>
              </div>
            ))}
          </div>
          <DialogFooter>
            <Button className="w-full" onClick={() => setIsAssessmentsOpen(false)}>Create New Assessment</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

    </React.Fragment>
  );
};

const StatCard = ({ title, value, subtitle, trend, trendUp, icon, alert }) => (
  <Card className={`border-border/50 shadow-sm hover:shadow-md transition-shadow ${alert ? 'border-destructive/50 bg-destructive/5' : ''}`}>
    <CardContent className="p-6">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <div className={`p-2 rounded-full ${alert ? 'bg-destructive/10' : 'bg-secondary'}`}>
          {icon}
        </div>
      </div>
      <div className="flex items-baseline justify-between">
        <h3 className="text-2xl font-bold text-foreground">{value}</h3>
        {trend && (
          <span className={`text-xs font-medium px-2 py-1 rounded-full ${alert ? 'text-destructive bg-destructive/10' :
            trendUp ? 'text-green-600 bg-green-100' : 'text-muted-foreground bg-secondary'
            }`}>
            {trend}
          </span>
        )}
      </div>
      {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
    </CardContent>
  </Card>
);

export default TeacherDashboard;