import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { LayoutDashboard, Dumbbell, LogOut, User as UserIcon } from 'lucide-react';
import { motion } from 'framer-motion';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { user, logout } = useAuth();
    const location = useLocation();

    const isActive = (path: string) => location.pathname === path;

    return (
        <div className="min-h-screen flex bg-[#f5f5f5]">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 fixed h-full z-10 hidden md:flex flex-col">
                <div className="p-6 border-b border-gray-100">
                    <h1 className="text-2xl font-bold tracking-tighter italic">NIKE<span className="text-accent">TRACK</span></h1>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    <Link to="/dashboard">
                        <div className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive('/dashboard') ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-50'}`}>
                            <LayoutDashboard size={20} />
                            <span className="font-medium">Dashboard</span>
                        </div>
                    </Link>
                    <Link to="/workouts">
                        <div className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive('/workouts') ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-50'}`}>
                            <Dumbbell size={20} />
                            <span className="font-medium">Workouts</span>
                        </div>
                    </Link>
                </nav>

                <div className="p-4 border-t border-gray-100">
                    <div className="flex items-center space-x-3 px-4 py-3 mb-2">
                        <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                            <UserIcon size={16} className="text-gray-600" />
                        </div>
                        <div className="flex-1 overflow-hidden">
                            <p className="text-sm font-medium truncate">{user?.name}</p>
                            <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                        </div>
                    </div>
                    <button
                        onClick={logout}
                        className="w-full flex items-center space-x-3 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm font-medium"
                    >
                        <LogOut size={18} />
                        <span>Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Mobile Header */}
            <div className="md:hidden fixed w-full bg-white z-20 border-b border-gray-200 px-4 py-3 flex justify-between items-center">
                <h1 className="text-xl font-bold tracking-tighter italic">NIKE<span className="text-accent">TRACK</span></h1>
                <button onClick={logout} className="p-2 text-gray-600">
                    <LogOut size={20} />
                </button>
            </div>

            {/* Main Content */}
            <main className="flex-1 md:ml-64 p-4 md:p-8 pt-20 md:pt-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    {children}
                </motion.div>
            </main>
        </div>
    );
};

export default Layout;
