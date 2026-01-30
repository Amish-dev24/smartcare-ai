
import React from 'react';
import { 
  Users, 
  UserCheck, 
  TrendingUp, 
  AlertTriangle, 
  Clock, 
  Download,
  MoreVertical,
  Check,
  X,
  Eye,
  Activity
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const data = [
  { name: 'Mon', bookings: 40 },
  { name: 'Tue', bookings: 30 },
  { name: 'Wed', bookings: 65 },
  { name: 'Thu', bookings: 45 },
  { name: 'Fri', bookings: 90 },
  { name: 'Sat', bookings: 75 },
  { name: 'Sun', bookings: 55 },
];

const AdminDashboard: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Administrative Dashboard</h1>
          <p className="text-gray-500">System oversight and professional verification</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100">
          <Download size={18} /> Export Reports
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        {[
          { label: 'Total Users', value: '1,248', icon: <Users />, color: 'blue' },
          { label: 'Verified Staff', value: '342', icon: <UserCheck />, color: 'green' },
          { label: 'Pending Docs', value: '24', icon: <Clock />, color: 'amber' },
          { label: 'Active Alerts', value: '3', icon: <AlertTriangle />, color: 'red' }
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
        {/* Charts */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <Activity size={20} className="text-blue-600" /> System Activity
            </h3>
            <select className="bg-gray-50 border border-gray-200 text-sm rounded-lg px-3 py-1.5 focus:outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="bookings" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pending Verifications */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Pending Verification</h3>
          <div className="space-y-6">
            {[
              { name: 'Dr. Kashif Jamil', role: 'Physio', docs: 2 },
              { name: 'Nurse Anum Naz', role: 'Nurse', docs: 3 },
              { name: 'Dr. Maria Khan', role: 'Psych', docs: 1 }
            ].map((p, idx) => (
              <div key={idx} className="flex items-center gap-4 group">
                <img src={`https://picsum.photos/seed/p${idx}/60/60`} className="w-12 h-12 rounded-xl object-cover" alt="" />
                <div className="flex-grow">
                  <p className="text-sm font-bold text-gray-900">{p.name}</p>
                  <p className="text-xs text-gray-400">{p.role} • {p.docs} Documents</p>
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-1.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100">
                    <Check size={16} />
                  </button>
                  <button className="p-1.5 bg-gray-50 text-gray-400 rounded-lg hover:bg-gray-100">
                    <Eye size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-3 text-sm font-bold text-blue-600 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors">
            View All Pending
          </button>
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-gray-100 flex justify-between items-center">
          <h3 className="text-lg font-bold text-gray-900">Recent Service Bookings</h3>
          <button className="text-sm text-blue-600 font-semibold hover:underline">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-8 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-widest">Patient</th>
                <th className="px-8 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-widest">Specialist</th>
                <th className="px-8 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-widest">Date/Time</th>
                <th className="px-8 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-widest">Status</th>
                <th className="px-8 py-4 text-right text-xs font-bold text-gray-400 uppercase tracking-widest">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {[
                { p: 'David Miller', s: 'Dr. Ali Ahmed', t: '14 Nov, 10:00 AM', status: 'Confirmed' },
                { p: 'Sarah Parker', s: 'Nurse Sara Khan', t: '14 Nov, 02:30 PM', status: 'Pending' },
                { p: 'Robert Chen', s: 'Dr. Ali Ahmed', t: '15 Nov, 09:00 AM', status: 'Completed' },
                { p: 'Linda Ross', s: 'Nurse Bilal Raza', t: '15 Nov, 12:00 PM', status: 'Cancelled' }
              ].map((row, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="px-8 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">
                        {row.p.charAt(0)}
                      </div>
                      <span className="text-sm font-semibold text-gray-900">{row.p}</span>
                    </div>
                  </td>
                  <td className="px-8 py-4 text-sm text-gray-600">{row.s}</td>
                  <td className="px-8 py-4 text-sm text-gray-600">{row.t}</td>
                  <td className="px-8 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      row.status === 'Confirmed' ? 'bg-green-100 text-green-700' :
                      row.status === 'Pending' ? 'bg-amber-100 text-amber-700' :
                      row.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-8 py-4 text-right">
                    <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                      <MoreVertical size={16} />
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

export default AdminDashboard;
