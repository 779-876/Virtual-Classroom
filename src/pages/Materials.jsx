import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search,
  MoreVertical,
  Sparkles,
  Clock,
  Upload
} from 'lucide-react';
import { Card, CardContent, CardFooter } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';

const Materials = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const fileInputRef = useRef(null);

  const courses = [
    {
      id: 1,
      title: 'Physics – Unit 1 Notes',
      instructor: 'Dr. Sarah Smith',
      lastAccessed: '2 hours ago',
      image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=800&auto=format&fit=crop&q=60',
      aiFeatures: ['PDF', 'AI Chat']
    },
    {
      id: 2,
      title: 'Calculus – Derivatives PPT',
      instructor: 'Prof. Alan Turing',
      lastAccessed: '1 day ago',
      image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&auto=format&fit=crop&q=60',
      aiFeatures: ['PPT', 'Summary']
    }
  ];

  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 🔹 Upload handler (backend later)
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    console.log('Uploaded Material:', file.name);
  };

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Materials</h1>
          <p className="text-muted-foreground mt-1">
            Access and upload learning materials.
          </p>
        </div>

        <div className="flex gap-3 items-center">
          {/* SEARCH */}
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search materials..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-secondary/30 border-transparent"
            />
          </div>

          {/* UPLOAD BUTTON */}
          <Button
            onClick={() => fileInputRef.current.click()}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Upload className="w-4 h-4 mr-2" />
            Upload
          </Button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.ppt,.pptx,.doc,.docx"
            hidden
            onChange={handleFileUpload}
          />
        </div>
      </div>

      {/* MATERIALS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course, index) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="overflow-hidden hover:shadow-lg transition-all h-full flex flex-col">
              <div className="relative h-40 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <CardContent className="p-5 flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg line-clamp-1">{course.title}</h3>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>

                <p className="text-sm text-muted-foreground mb-4">
                  {course.instructor}
                </p>

                <div className="flex flex-wrap gap-2">
                  {course.aiFeatures.map((feature, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-secondary/50 text-xs"
                    >
                      <Sparkles className="w-3 h-3 text-primary" />
                      {feature}
                    </span>
                  ))}
                </div>
              </CardContent>

              <CardFooter className="p-5 pt-0 border-t mt-auto">
                <div className="w-full flex items-center justify-between">
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {course.lastAccessed}
                  </span>

                  <Link to={`/material/${course.id}`}>
                    <Button size="sm">Open</Button>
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

export default Materials;
