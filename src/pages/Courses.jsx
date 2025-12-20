import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search,
  BookOpen,
  PlayCircle,
  FileText,
  MoreVertical,
  Sparkles,
  Clock,
  Star
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';

const Courses = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const courses = [
    {
      id: 1,
      title: 'Physics 101: Mechanics',
      instructor: 'Dr. Sarah Smith',
      progress: 65,
      totalModules: 12,
      completedModules: 8,
      lastAccessed: '2 hours ago',
      image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=800&auto=format&fit=crop&q=60',
      aiFeatures: ['Flashcards', 'Quiz']
    },
    {
      id: 2,
      title: 'Calculus I: Limits & Derivatives',
      instructor: 'Prof. Alan Turing',
      progress: 30,
      totalModules: 15,
      completedModules: 4,
      lastAccessed: '1 day ago',
      image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&auto=format&fit=crop&q=60',
      aiFeatures: ['Summary']
    },
    {
      id: 3,
      title: 'World History: The 20th Century',
      instructor: 'Ms. Emily Blunt',
      progress: 0,
      totalModules: 10,
      completedModules: 0,
      lastAccessed: 'Never',
      image: 'https://images.unsplash.com/photo-1447069387593-a5de0862481e?w=800&auto=format&fit=crop&q=60',
      aiFeatures: ['Timeline', 'Quiz']
    },
    {
      id: 4,
      title: 'Introduction to Computer Science',
      instructor: 'Dr. Grace Hopper',
      progress: 90,
      totalModules: 20,
      completedModules: 18,
      lastAccessed: '3 days ago',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=60',
      aiFeatures: ['Code Review', 'Flashcards']
    }
  ];

  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">My Courses</h1>
          <p className="text-muted-foreground mt-1">Access your intelligent learning materials.</p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-secondary/30 border-transparent focus:bg-background focus:border-primary/50 transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course, index) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="overflow-hidden hover:shadow-lg transition-all border-border/50 group h-full flex flex-col">
              <div className="relative h-40 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
                  <span className="text-white text-xs font-medium bg-black/30 backdrop-blur-sm px-2 py-1 rounded-md border border-white/10">
                    {course.totalModules} Modules
                  </span>
                  {course.progress > 0 && (
                    <span className="text-white text-xs font-medium bg-primary/80 backdrop-blur-sm px-2 py-1 rounded-md">
                      {course.progress}% Complete
                    </span>
                  )}
                </div>
              </div>

              <CardContent className="p-5 flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg text-foreground line-clamp-1">{course.title}</h3>
                  <Button variant="ghost" size="icon" className="h-8 w-8 -mr-2 text-muted-foreground">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{course.instructor}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {course.aiFeatures.map((feature, i) => (
                    <span key={i} className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-secondary/50 text-xs font-medium text-secondary-foreground border border-secondary">
                      <Sparkles className="w-3 h-3 text-primary" />
                      {feature}
                    </span>
                  ))}
                </div>
              </CardContent>

              <CardFooter className="p-5 pt-0 border-t border-border/50 bg-secondary/10 mt-auto">
                <div className="w-full flex items-center justify-between mt-4">
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {course.lastAccessed}
                  </span>
                  <Link to={`/course/${course.id}`}>
                    <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                      {course.progress === 0 ? 'Start Learning' : 'Continue'}
                    </Button>
                  </Link>
                </div>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Courses;