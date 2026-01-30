
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../App';
import { ShieldCheck, User as UserIcon, Lock, AlertCircle, Info } from 'lucide-react';

const LoginPage: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useUser();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate network delay
    setTimeout(() => {
      if (username === 'patient' && password === 'password123') {
        login('Patient');
        navigate('/');
      } else if (username === 'doctor' && password === 'password123') {
        login('Provider');
        navigate('/');
      } else if (username === 'admin' && password === 'password123') {
        login('Admin');
        navigate('/');
      } else {
        setError('Invalid credentials. Please use the provided test accounts.');
        setIsLoading(false);
      }
    }, 800);
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center px-4 py-12 bg-gradient-to-br from-gray-50 to-blue-50/30">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-blue-600 text-white shadow-2xl shadow-blue-100 mb-8 transform transition-transform hover:scale-105 duration-300">
            <ShieldCheck size={40} />
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-3 tracking-tight">Portal Access</h1>
          <p className="text-gray-500 font-medium">Enter your credentials to manage your health</p>
        </div>

        <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-blue-100/50 border border-white/50 backdrop-blur-sm">
          <form onSubmit={handleLogin} className="space-y-8">
            {error && (
              <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-start gap-3 animate-shake">
                <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={18} />
                <p className="text-xs text-red-800 leading-relaxed font-bold">{error}</p>
              </div>
            )}

            <div className="space-y-3">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">User Identifier</label>
              <div className="relative group">
                <UserIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-14 pr-6 py-5 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-100 focus:bg-white focus:border-blue-500 transition-all text-sm font-medium"
                  placeholder="Username"
                  required
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Secure Password</label>
              <div className="relative group">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-14 pr-6 py-5 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-100 focus:bg-white focus:border-blue-500 transition-all text-sm font-medium"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-5 rounded-2xl font-bold text-white shadow-xl transition-all transform active:scale-[0.98] ${
                isLoading 
                  ? 'bg-blue-400 cursor-not-allowed' 
                  : 'bg-blue-600 hover:bg-blue-700 hover:shadow-blue-200 shadow-blue-100'
              }`}
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-3">
                  <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Verifying Session...</span>
                </div>
              ) : (
                'Log In to Dashboard'
              )}
            </button>
          </form>

          <div className="mt-10 pt-10 border-t border-gray-100">
            <div className="bg-blue-50/50 p-6 rounded-3xl border border-blue-100">
              <p className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                <Info size={12} /> Test Credentials
              </p>
              <div className="space-y-3">
                {[
                  { r: 'Patient', u: 'patient' },
                  { r: 'Doctor', u: 'doctor' },
                  { r: 'Admin', u: 'admin' }
                ].map(acc => (
                  <button 
                    key={acc.u}
                    onClick={() => { setUsername(acc.u); setPassword('password123'); }}
                    className="w-full flex justify-between items-center px-4 py-3 bg-white border border-gray-100 text-[11px] font-bold text-gray-600 rounded-xl hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all shadow-sm"
                  >
                    <span>{acc.r} Access</span>
                    <span className="opacity-50 font-normal">Use {acc.u}</span>
                  </button>
                ))}
              </div>
              <p className="mt-4 text-[10px] text-blue-400 text-center font-medium italic">All passwords: password123</p>
            </div>
          </div>
        </div>
        
        <p className="text-center mt-8 text-sm text-gray-500 font-medium">
          New here? <span className="text-blue-600 cursor-pointer hover:underline">Apply for membership</span>
        </p>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }
        .animate-shake {
          animation: shake 0.2s ease-in-out 0s 2;
        }
      `}</style>
    </div>
  );
};

export default LoginPage;
