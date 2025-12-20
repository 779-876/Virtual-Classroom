import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { Search, Bell, User } from 'lucide-react';
import { Input } from './ui/input';
import { useAuth } from '../contexts/AuthContext';

const DashboardLayout = () => {
    const { user } = useAuth();

    return (
        <div className="min-h-screen bg-background flex">
            <Sidebar />

            <div className="flex-1 md:ml-64 transition-all duration-300">
                {/* Topbar */}
                <header className="sticky top-0 z-20 bg-background/80 backdrop-blur-md border-b border-border/50 px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center flex-1 max-w-xl">
                        <div className="relative w-full">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search..."
                                className="pl-10 bg-secondary/30 border-transparent focus:bg-background focus:border-primary/50 transition-all"
                            />
                        </div>
                    </div>

                    <div className="flex items-center space-x-4 ml-4">
                        <button className="relative p-2 rounded-full hover:bg-secondary/50 transition-colors">
                            <Bell className="h-5 w-5 text-muted-foreground" />
                            <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-destructive rounded-full border-2 border-background"></span>
                        </button>
                        <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold border border-primary/20">
                            {user?.email?.[0].toUpperCase() || 'U'}
                        </div>
                    </div>
                </header>

                {/* Main Content */}
                <main className="p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
