
import React from 'react';
import { 
  User as UserIcon, 
  Settings, 
  History, 
  FileText, 
  CreditCard, 
  LogOut, 
  Mail, 
  Phone, 
  MapPin, 
  Camera,
  Heart,
  Calendar,
  Award,
  Clock,
  Briefcase
} from 'lucide-react';
import { useUser } from '../App';

const ProfilePage: React.FC = () => {
  const { role } = useUser();

  const isDoctor = role === 'Provider';

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full md:w-1/4 space-y-6">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className={`h-24 bg-gradient-to-r ${isDoctor ? 'from-indigo-600 to-teal-500' : 'from-blue-500 to-indigo-600'}`} />
            <div className="px-6 pb-6 relative">
              <div className="relative inline-block -mt-12 mb-4">
                <img 
                  src={`https://picsum.photos/seed/${role}/200/200`} 
                  alt="Profile" 
                  className="w-24 h-24 rounded-3xl border-4 border-white object-cover shadow-lg"
                />
                <button className="absolute bottom-1 right-1 p-1.5 bg-white rounded-lg shadow-md border border-gray-100 text-gray-500 hover:text-blue-600 transition-colors">
                  <Camera size={14} />
                </button>
              </div>
              <h2 className="text-xl font-bold text-gray-900">
                {isDoctor ? 'Dr. Sarah Johnson' : 'Alex Smith'}
              </h2>
              <p className="text-sm text-gray-500 mb-6">
                {isDoctor ? 'Chief Medical Officer • 12 Yrs Exp' : 'Premium Member since 2024'}
              </p>
              
              <div className="space-y-4">
                {isDoctor ? (
                  <>
                    <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium bg-indigo-50 text-indigo-600">
                      <LayoutDashboard size={18} /> Practice Stats
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50">
                      <Award size={18} /> Credentials
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50">
                      <Briefcase size={18} /> Payout Methods
                    </button>
                  </>
                ) : (
                  <>
                    <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium bg-blue-50 text-blue-600">
                      <History size={18} /> My Appointments
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50">
                      <FileText size={18} /> Medical Records
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50">
                      <Heart size={18} /> Mental Wellness
                    </button>
                  </>
                )}
                <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50">
                  <Settings size={18} /> Account Settings
                </button>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100">
                <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-all">
                  <LogOut size={18} /> Sign Out
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="w-full md:w-3/4 space-y-8">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-6">
              {isDoctor ? 'Professional Information' : 'Personal Information'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Full Name</label>
                <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl">
                  <UserIcon size={18} className="text-gray-400" />
                  <span className="text-sm text-gray-900">{isDoctor ? 'Dr. Sarah Johnson' : 'Alex Smith'}</span>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Email Address</label>
                <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl">
                  <Mail size={18} className="text-gray-400" />
                  <span className="text-sm text-gray-900">{isDoctor ? 's.johnson@smartcare.ai' : 'alex.smith@example.com'}</span>
                </div>
              </div>
              {isDoctor ? (
                <>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Medical License #</label>
                    <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl">
                      <Award size={18} className="text-gray-400" />
                      <span className="text-sm text-gray-900">MC-2024-99812</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Consultation Fee</label>
                    <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl">
                      <DollarSign size={18} className="text-gray-400" />
                      <span className="text-sm text-gray-900">$120.00 / hour</span>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Phone Number</label>
                    <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl">
                      <Phone size={18} className="text-gray-400" />
                      <span className="text-sm text-gray-900">+1 (555) 123-4567</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Default Location</label>
                    <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl">
                      <MapPin size={18} className="text-gray-400" />
                      <span className="text-sm text-gray-900">Downtown, Metropolis</span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {!isDoctor && (
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Health Snapshot</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="p-4 bg-rose-50 rounded-2xl border border-rose-100">
                  <p className="text-xs font-bold text-rose-400 uppercase tracking-widest mb-1">Blood Type</p>
                  <p className="text-xl font-bold text-rose-900">O Negative</p>
                </div>
                <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                  <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-1">Weight</p>
                  <p className="text-xl font-bold text-indigo-900">72.0 kg</p>
                </div>
                <div className="p-4 bg-teal-50 rounded-2xl border border-teal-100">
                  <p className="text-xs font-bold text-teal-400 uppercase tracking-widest mb-1">Height</p>
                  <p className="text-xl font-bold text-teal-900">180 cm</p>
                </div>
              </div>
            </div>
          )}

          {isDoctor && (
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Availability Settings</h3>
              <div className="space-y-4">
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day) => (
                  <div key={day} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <span className="font-semibold text-gray-700">{day}</span>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-gray-500">09:00 AM - 05:00 PM</span>
                      <div className="w-10 h-5 bg-indigo-600 rounded-full relative">
                        <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full shadow-sm" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Simple icon helpers with optional className support to match lucide-react patterns
const LayoutDashboard = ({ size, className }: { size: number; className?: string }) => (
  <svg width={size} height={size} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>
);
const DollarSign = ({ size, className }: { size: number; className?: string }) => (
  <svg width={size} height={size} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
);

export default ProfilePage;
