import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, ArrowRight, Loader2, User, Mail, Lock, ShieldCheck, Users } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { useAuth } from '../contexts/AuthContext';

const Signup = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'student'
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        setIsLoading(true);

        try {
            const response = await fetch('http://localhost:5000/api/auth/signup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    password: formData.password,
                    role: formData.role
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Signup failed');
            }

            localStorage.setItem('token', data.token);
            login({ email: data.user.email, role: data.user.role, name: data.user.name, id: data.user.id });
            navigate('/dashboard');
        } catch (err) {
            setError(err.message || 'An error occurred during signup');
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
                        <h2 className="text-3xl font-bold tracking-tight text-foreground">Create an account</h2>
                        <p className="text-muted-foreground">
                            Join the intelligent learning revolution.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="p-4 bg-destructive/10 border border-destructive/30 rounded-lg text-destructive text-sm">
                                {error}
                            </div>
                        )}
                        <div className="grid grid-cols-3 gap-4 mb-4">
                            <button
                                type="button"
                                onClick={() => setFormData({ ...formData, role: 'student' })}
                                className={`p-4 rounded-xl border text-center transition-all ${formData.role === 'student'
                                    ? 'border-primary bg-primary/5 text-primary ring-1 ring-primary'
                                    : 'border-border hover:border-primary/50 text-muted-foreground'
                                    }`}
                            >
                                <User className="w-6 h-6 mx-auto mb-2" />
                                <span className="text-sm font-medium">Student</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setFormData({ ...formData, role: 'teacher' })}
                                className={`p-4 rounded-xl border text-center transition-all ${formData.role === 'teacher'
                                    ? 'border-primary bg-primary/5 text-primary ring-1 ring-primary'
                                    : 'border-border hover:border-primary/50 text-muted-foreground'
                                    }`}
                            >
                                <ShieldCheck className="w-6 h-6 mx-auto mb-2" />
                                <span className="text-sm font-medium">Teacher</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setFormData({ ...formData, role: 'parent' })}
                                className={`p-4 rounded-xl border text-center transition-all ${formData.role === 'parent'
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
                                <label className="text-sm font-medium leading-none">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        name="name"
                                        placeholder="John Doe"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="pl-10 bg-secondary/30 border-border/50 focus:bg-background"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium leading-none">Email</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        name="email"
                                        type="email"
                                        placeholder="name@example.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="pl-10 bg-secondary/30 border-border/50 focus:bg-background"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium leading-none">Password</label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        name="password"
                                        type="password"
                                        placeholder="Create a password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                        className="pl-10 bg-secondary/30 border-border/50 focus:bg-background"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium leading-none">Confirm Password</label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        name="confirmPassword"
                                        type="password"
                                        placeholder="Confirm your password"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        required
                                        className="pl-10 bg-secondary/30 border-border/50 focus:bg-background"
                                    />
                                </div>
                            </div>
                        </div>

                        <Button type="submit" className="w-full h-11 text-base" disabled={isLoading}>
                            {isLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Creating account...
                                </>
                            ) : (
                                <>
                                    Get Started
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </>
                            )}
                        </Button>
                    </form>

                    <div className="text-center text-sm text-muted-foreground">
                        Already have an account?{' '}
                        <Link to="/login" className="font-medium text-primary hover:underline">
                            Sign in
                        </Link>
                    </div>
                </motion.div>
            </div>

            {/* Right Side - Image/Showcase */}
            <div className="hidden lg:block relative bg-muted overflow-hidden">
                <div className="absolute inset-0 bg-primary/10"></div>
                <div className="absolute inset-0 flex items-center justify-center p-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="relative w-full max-w-lg"
                    >
                        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
                        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>

                        <div className="relative z-10 text-center space-y-6">
                            <h2 className="text-4xl font-bold text-foreground">Start your journey</h2>
                            <p className="text-lg text-muted-foreground">
                                "Education is not the learning of facts, but the training of the mind to think."
                            </p>
                            <div className="flex justify-center gap-4">
                                <div className="p-4 bg-background/80 backdrop-blur-md rounded-2xl shadow-lg border border-white/20">
                                    <div className="text-3xl font-bold text-primary">10k+</div>
                                    <div className="text-sm text-muted-foreground">Students</div>
                                </div>
                                <div className="p-4 bg-background/80 backdrop-blur-md rounded-2xl shadow-lg border border-white/20">
                                    <div className="text-3xl font-bold text-accent">500+</div>
                                    <div className="text-sm text-muted-foreground">Institutes</div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Signup;
