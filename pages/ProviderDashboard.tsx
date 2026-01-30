
import React from 'react';
import { 
  Users, 
  Calendar, 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  MoreVertical,
  Activity,
  DollarSign,
  MessageCircle
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', revenue: 4000 },
  { name: 'Tue', revenue: 3000 },
  { name: 'Wed', revenue: 6500 },
  { name: 'Thu', revenue: 4500 },
  { name: 'Fri', revenue: 9000 },
  { name: 'Sat', revenue: 7500 },
  { name: 'Sun', revenue: 5500 },
];

const ProviderDashboard: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Practice Overview</h1>
        <p className="text-gray-500">Welcome back, Dr. Johnson. You have 4 appointments today.</p>
      </div>

      {/* Doctor Specific Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Today\'s Patients', value: '4', icon: <Users />, color: 'blue' },
          { label: 'Pending Requests', value: '2', icon: <Clock />, color: 'amber' },
          { label: 'Monthly Revenue', value: '$12,450', icon: <DollarSign />, color: 'green' },
          { label: 'Average Rating', value: '4.9', icon: <Activity />, color: 'indigo' }
        ].map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-6">
            <div className={`w-14 h-14 bg-${stat.color}-50 text-${stat.color}-600 rounded-2xl flex items-center justify-center shadow-inner`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <TrendingUp size={20} className="text-blue-600" /> Revenue Growth
            </h3>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="revenue" fill="#4f46e5" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Next Patient */}
        <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-100 relative overflow-hidden">
          <h3 className="text-lg font-bold mb-6 relative z-10">Up Next</h3>
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-6">
              <img src="https://picsum.photos/seed/patient1/100/100" className="w-16 h-16 rounded-2xl border-2 border-white/20" alt="" />
              <div>
                <p className="font-bold text-xl">Robert Chen</p>
                <p className="text-indigo-200 text-sm">Post-Op Consultation</p>
              </div>
            </div>
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3 text-sm bg-white/10 p-3 rounded-xl">
                <Clock size={16} />
                Starts in 15 mins (10:00 AM)
              </div>
              <div className="flex items-center gap-3 text-sm bg-white/10 p-3 rounded-xl">
                <Calendar size={16} />
                In-Home Visit (Downtown)
              </div>
            </div>
            <button className="w-full py-3 bg-white text-indigo-600 font-bold rounded-xl hover:bg-indigo-50 transition-all">
              Launch Session
            </button>
          </div>
          <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-2xl" />
        </div>
      </div>

      {/* Appointment Table (Only for this specific doctor) */}
      <div className="mt-8 bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-gray-100 flex justify-between items-center">
          <h3 className="text-lg font-bold text-gray-900">My Appointments</h3>
          <button className="text-sm text-blue-600 font-semibold hover:underline">Full Schedule</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase">Patient</th>
                <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase">Visit Type</th>
                <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase">Status</th>
                <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {[
                { p: 'David Miller', t: 'Heart Checkup', s: 'Confirmed', img: 'dm' },
                { p: 'Sarah Parker', t: 'Follow-up', s: 'Pending', img: 'sp' },
                { p: 'Robert Chen', t: 'Post-Op', s: 'Confirmed', img: 'rc' },
              ].map((row, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="px-8 py-4">
                    <div className="flex items-center gap-3">
                      <img src={`https://picsum.photos/seed/${row.img}/60/60`} className="w-8 h-8 rounded-full" alt="" />
                      <span className="text-sm font-semibold text-gray-900">{row.p}</span>
                    </div>
                  </td>
                  <td className="px-8 py-4 text-sm text-gray-600">{row.t}</td>
                  <td className="px-8 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                      row.s === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {row.s}
                    </span>
                  </td>
                  <td className="px-8 py-4 text-right">
                    <button className="p-2 text-gray-400 hover:text-blue-600 rounded-lg">
                      <MessageCircle size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProviderDashboard;
