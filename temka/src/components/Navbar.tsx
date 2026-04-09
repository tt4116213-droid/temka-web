import { motion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { LogOut, User, Calendar, CreditCard, Home } from 'lucide-react';
import { cn } from '@/src/utils/cn';

interface NavbarProps {
  user: any;
  onLogout: () => void;
}

export default function Navbar({ user, onLogout }: NavbarProps) {
  const location = useLocation();

  const navItems = [
    { name: 'Нүүр', path: '/', icon: Home, color: 'text-blue-600', bg: 'bg-blue-50' },
    { name: 'Хуваарь', path: '/schedule', icon: Calendar, color: 'text-purple-600', bg: 'bg-purple-50' },
    { name: 'Төлбөр', path: '/payment', icon: CreditCard, color: 'text-pink-600', bg: 'bg-pink-50' },
    { name: 'Миний хуудас', path: '/dashboard', icon: User, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 via-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-500/20 group-hover:rotate-6 transition-transform duration-300">
              <span className="text-white font-bold text-2xl">K</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 leading-none">
                K-Learning
              </span>
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mt-1">
                Education Center
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "px-5 py-2.5 rounded-2xl text-sm font-bold transition-all duration-300 flex items-center space-x-2 group",
                  location.pathname === item.path
                    ? `${item.bg} ${item.color} shadow-sm`
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                )}
              >
                <item.icon className={cn(
                  "w-4 h-4 transition-transform duration-300 group-hover:scale-110",
                  location.pathname === item.path ? item.color : "text-gray-400"
                )} />
                <span>{item.name}</span>
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-medium">
                    {user.email?.[0].toUpperCase()}
                  </div>
                  <span className="hidden sm:inline text-sm text-gray-700 font-medium">
                    {user.displayName || user.email}
                  </span>
                </div>
                <button
                  onClick={onLogout}
                  className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full text-sm font-semibold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 hover:scale-105"
              >
                Нэвтрэх
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
