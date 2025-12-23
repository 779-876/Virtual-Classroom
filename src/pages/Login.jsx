import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, ArrowRight, Loader2, User, ShieldCheck, Users } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { useAuth } from '../contexts/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }

      localStorage.setItem('token', data.token);
      login({ email: data.user.email, role: data.user.role, name: data.user.name, id: data.user.id });
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'An error occurred during login');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background">
      {/* Left Side - Form */}
      <div className="flex items-center justify-center p-8 sm:p-12 lg:p-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md space-y-8"
        >
          <div className="space-y-2">
            <Link to="/" className="inline-flex items-center space-x-2 mb-8">
              <div className="bg-primary p-1.5 rounded-lg">
                <BookOpen className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground tracking-tight">
                Edu<span className="text-primary">Genius</span>
              </span>
            </Link>
            <h2 className="text-3xl font-bold tracking-tight text-foreground">Welcome back</h2>
            <p className="text-muted-foreground">
              Enter your credentials to access your intelligent classroom.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-4 bg-destructive/10 border border-destructive/30 rounded-lg text-destructive text-sm">
                {error}
              </div>
            )}
            {/* Role Selector */}
            <div className="grid grid-cols-3 gap-4 mb-4">
              <button
                type="button"
                onClick={() => setRole('student')}
                className={`p-4 rounded-xl border text-center transition-all ${role === 'student'
                  ? 'border-primary bg-primary/5 text-primary ring-1 ring-primary'
                  : 'border-border hover:border-primary/50 text-muted-foreground'
                  }`}
              >
                <User className="w-6 h-6 mx-auto mb-2" />
                <span className="text-sm font-medium">Student</span>
              </button>
              <button
                type="button"
                onClick={() => setRole('teacher')}
                className={`p-4 rounded-xl border text-center transition-all ${role === 'teacher'
                  ? 'border-primary bg-primary/5 text-primary ring-1 ring-primary'
                  : 'border-border hover:border-primary/50 text-muted-foreground'
                  }`}
              >
                <ShieldCheck className="w-6 h-6 mx-auto mb-2" />
                <span className="text-sm font-medium">Teacher</span>
              </button>
              <button
                type="button"
                onClick={() => setRole('parent')}
                className={`p-4 rounded-xl border text-center transition-all ${role === 'parent'
                  ? 'border-primary bg-primary/5 text-primary ring-1 ring-primary'
                  : 'border-border hover:border-primary/50 text-muted-foreground'
                  }`}
              >
                <Users className="w-6 h-6 mx-auto mb-2" />
                <span className="text-sm font-medium">Parent</span>
              </button>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-secondary/30 border-border/50 focus:bg-background transition-all"
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="password" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Password
                  </label>
                  <a href="#" className="text-sm font-medium text-primary hover:underline">
                    Forgot password?
                  </a>
                </div>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="bg-secondary/30 border-border/50 focus:bg-background transition-all"
                />
              </div>
            </div>

            <Button type="submit" className="w-full h-11 text-base" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign in
                  <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </form>

          <div className="text-center text-sm text-muted-foreground">
            Don't have an account?{' '}
            <Link to="/signup" className="font-medium text-primary hover:underline">
              Create an account
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Right Side - Image/Showcase */}
      <div className="hidden lg:block relative bg-muted">
        <div className="absolute inset-0 bg-primary/10"></div>
        <div className="absolute inset-0 flex items-center justify-center p-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative w-full max-w-lg aspect-square"
          >
            {/* Abstract Shapes */}
            <div className="absolute top-0 -left-4 w-72 h-72 bg-primary/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute top-0 -right-4 w-72 h-72 bg-accent/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-8 left-20 w-72 h-72 bg-secondary/40 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

            <div className="relative bg-card/80 backdrop-blur-3xl rounded-2xl shadow-2xl border border-white/20 p-8">
              <div className="space-y-6">
                <div className="h-2 w-1/3 bg-primary/20 rounded"></div>
                <div className="space-y-2">
                  <div className="h-2 w-full bg-secondary rounded"></div>
                  <div className="h-2 w-full bg-secondary rounded"></div>
                  <div className="h-2 w-2/3 bg-secondary rounded"></div>
                </div>
                <div className="flex gap-4 pt-4">
                  <div className="h-20 w-20 rounded-lg bg-primary/10 flex items-center justify-center">
                    <BookOpen className="h-8 w-8 text-primary" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="h-2 w-full bg-secondary rounded"></div>
                    <div className="h-2 w-full bg-secondary rounded"></div>
                  </div>
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-border/50">
                <p className="text-sm font-medium text-foreground">
                  "The AI insights helped me identify at-risk students weeks before exams."
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  — Sarah J., Physics Professor
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Login;