
import React, { useState, createContext, useContext } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { 
  Home, 
  MessageSquare, 
  User as UserIcon, 
  Search, 
  LayoutDashboard,
  Calendar,
  Bell,
  Menu,
  X,
  LogOut,
  Users,
  ShieldCheck,
  Activity
} from 'lucide-react';
import LandingPage from './pages/LandingPage';
import ChatAssistant from './pages/ChatAssistant';
import BookingSystem from './pages/BookingSystem';
import ProviderDashboard from './pages/ProviderDashboard';
import ProfilePage from './pages/ProfilePage';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import { Role } from './types';

interface UserContextType {
  role: Role | null;
  isAuthenticated: boolean;
  login: (role: Role) => void;
  logout: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUser must be used within UserProvider");
  return context;
};

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { role, logout, isAuthenticated } = useUser();
  const location = useLocation();

  if (!isAuthenticated) return null;

  const getNavItems = () => {
    switch(role) {
      case 'Patient':
        return [
          { path: '/', label: 'Home', icon: <Home size={20} /> },
          { path: '/assistant', label: 'AI Assistant', icon: <MessageSquare size={20} /> },
          { path: '/booking', label: 'Find Doctors', icon: <Search size={20} /> },
          { path: '/profile', label: 'My Health', icon: <UserIcon size={20} /> },
        ];
      case 'Provider':
        return [
          { path: '/', label: 'Practice Home', icon: <LayoutDashboard size={20} /> },
          { path: '/assistant', label: 'Clinical AI', icon: <MessageSquare size={20} /> },
          { path: '/profile', label: 'My Profile', icon: <UserIcon size={20} /> },
        ];
      case 'Admin':
        return [
          { path: '/', label: 'Admin Panel', icon: <ShieldCheck size={20} /> },
          { path: '/assistant', label: 'Support AI', icon: <MessageSquare size={20} /> },
          { path: '/profile', label: 'System Settings', icon: <UserIcon size={20} /> },
        ];
      default:
        return [];
    }
  };

  const navItems = getNavItems();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2 group">
              <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold transform group-hover:rotate-12 transition-transform shadow-lg shadow-blue-100">S</div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">SmartCare AI</span>
            </Link>
            <div className="hidden md:ml-10 md:flex md:space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-all ${
                    isActive(item.path)
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {item.icon}
                  <span className="ml-2">{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-5">
            <button className="p-2 text-gray-400 hover:text-blue-500 rounded-xl hover:bg-blue-50 transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-px bg-gray-200" />
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-xs font-bold text-gray-900 leading-none mb-1">
                  {role === 'Patient' ? 'Alex Smith' : role === 'Provider' ? 'Dr. Sarah Johnson' : 'Admin User'}
                </p>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">{role}</p>
              </div>
              <Link to="/profile">
                <img
                  className="h-10 w-10 rounded-xl border-2 border-blue-100 cursor-pointer hover:border-blue-500 transition-all object-cover shadow-sm"
                  src={`https://picsum.photos/seed/${role}/100/100`}
                  alt="Profile"
                />
              </Link>
              <button 
                onClick={logout}
                className="p-2 text-gray-400 hover:text-red-500 rounded-xl hover:bg-red-50 transition-all"
                title="Logout"
              >
                <LogOut size={20} />
              </button>
            </div>
          </div>
          <div className="-mr-2 flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 animate-in slide-in-from-top duration-300">
          <div className="pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center px-4 py-4 text-base font-semibold ${
                  isActive(item.path)
                    ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-500'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <span className="mr-3 text-blue-500">{item.icon}</span>
                {item.label}
              </Link>
            ))}
            <button 
              onClick={() => { logout(); setIsOpen(false); }}
              className="w-full flex items-center px-4 py-4 text-base font-semibold text-red-600 hover:bg-red-50"
            >
              <LogOut size={20} className="mr-3" />
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

const ProtectedRoute: React.FC<React.PropsWithChildren> = ({ children }) => {
  const { isAuthenticated } = useUser();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

const App: React.FC = () => {
  const [role, setRole] = useState<Role | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = (newRole: Role) => {
    setRole(newRole);
    setIsAuthenticated(true);
  };

  const logout = () => {
    setRole(null);
    setIsAuthenticated(false);
  };

  const getMainRoute = () => {
    if (role === 'Patient') return <LandingPage />;
    if (role === 'Provider') return <ProviderDashboard />;
    if (role === 'Admin') return <AdminDashboard />;
    return <Navigate to="/login" />;
  };

  return (
    <UserContext.Provider value={{ role, isAuthenticated, login, logout }}>
      <Router>
        <div className="min-h-screen flex flex-col bg-[#F9FAFB]">
          <Navigation />
          <main className="flex-grow">
            <Routes>
              <Route path="/login" element={isAuthenticated ? <Navigate to="/" /> : <LoginPage />} />
              <Route path="/" element={<ProtectedRoute>{getMainRoute()}</ProtectedRoute>} />
              <Route path="/assistant" element={<ProtectedRoute><ChatAssistant /></ProtectedRoute>} />
              <Route path="/booking" element={<ProtectedRoute><BookingSystem /></ProtectedRoute>} />
              <Route path="/dashboard" element={<ProtectedRoute><ProviderDashboard /></ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
          <footer className="bg-white border-t border-gray-100 py-12 mt-12">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">S</div>
                  <span className="text-xl font-bold text-gray-900">SmartCare AI</span>
                </div>
                <p className="text-gray-500 max-w-sm mb-6 leading-relaxed">
                  The world's first AI-integrated marketplace for verified home healthcare. Connecting families with professional care providers since 2024.
                </p>
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 hover:text-blue-500 hover:bg-blue-50 cursor-pointer transition-all"><Activity size={20} /></div>
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 hover:text-blue-500 hover:bg-blue-50 cursor-pointer transition-all"><Users size={20} /></div>
                </div>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-6 uppercase text-[10px] tracking-widest">Platform</h4>
                <ul className="space-y-4 text-sm text-gray-500">
                  <li><Link to="/booking" className="hover:text-blue-600">Find a Specialist</Link></li>
                  <li><Link to="/assistant" className="hover:text-blue-600">Symptom Checker</Link></li>
                  <li><Link to="/profile" className="hover:text-blue-600">Health History</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-6 uppercase text-[10px] tracking-widest">Legal</h4>
                <ul className="space-y-4 text-sm text-gray-500">
                  <li><Link to="/" className="hover:text-blue-600">Privacy Policy</Link></li>
                  <li><Link to="/" className="hover:text-blue-600">Terms of Service</Link></li>
                  <li><Link to="/" className="hover:text-blue-600">Cookies Settings</Link></li>
                </ul>
              </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-gray-400">© 2025 SmartCare AI Global. All rights reserved.</p>
              <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span> System Status: All Systems Operational
              </div>
            </div>
          </footer>
        </div>
      </Router>
    </UserContext.Provider>
  );
};

export default App;
