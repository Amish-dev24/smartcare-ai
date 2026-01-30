
import React, { useState } from 'react';
import { 
  Search, 
  MapPin, 
  Filter, 
  Star, 
  CheckCircle2, 
  Navigation, 
  ChevronRight, 
  Calendar as CalendarIcon, 
  Clock,
  Shield,
  CreditCard,
  X,
  Heart
} from 'lucide-react';
import { Provider } from '../types';

const MOCK_PROVIDERS: Provider[] = [
  {
    id: '1',
    name: 'Dr. Ali Ahmed',
    specialization: 'Physiotherapist',
    rating: 4.8,
    hourlyRate: 1500,
    isVerified: true,
    isAvailable: true,
    location: 'Johar Town, Lahore',
    distance: '1.2 km'
  },
  {
    id: '2',
    name: 'Nurse Sara Khan',
    specialization: 'Registered Nurse',
    rating: 4.9,
    hourlyRate: 800,
    isVerified: true,
    isAvailable: true,
    location: 'Gulberg, Lahore',
    distance: '3.5 km'
  },
  {
    id: '3',
    name: 'Dr. Usman Malik',
    specialization: 'Psychologist',
    rating: 4.7,
    hourlyRate: 2500,
    isVerified: true,
    isAvailable: false,
    location: 'DHA Phase 5, Lahore',
    distance: '8.1 km'
  },
  {
    id: '4',
    name: 'Nurse Bilal Raza',
    specialization: 'Home Care Nurse',
    rating: 4.5,
    hourlyRate: 700,
    isVerified: true,
    isAvailable: true,
    location: 'Model Town, Lahore',
    distance: '4.2 km'
  },
  {
    id: '5',
    name: 'Dr. Maria Khan',
    specialization: 'General Practitioner',
    rating: 4.9,
    hourlyRate: 3000,
    isVerified: true,
    isAvailable: true,
    location: 'Bahria Town, Lahore',
    distance: '12.4 km'
  },
  {
    id: '6',
    name: 'Nurse Amina Syed',
    specialization: 'Registered Nurse',
    rating: 4.6,
    hourlyRate: 900,
    isVerified: true,
    isAvailable: true,
    location: 'Wapda Town, Lahore',
    distance: '5.6 km'
  }
];

const BookingSystem: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);
  const [isBookingSuccess, setIsBookingSuccess] = useState(false);

  const categories = ['All', 'Nurse', 'Physiotherapist', 'Psychologist', 'Doctor'];

  const filteredProviders = MOCK_PROVIDERS.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.specialization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === 'All' || p.specialization.includes(category);
    return matchesSearch && matchesCategory;
  });

  const handleConfirmBooking = () => {
    setIsBookingSuccess(true);
    setTimeout(() => {
      setSelectedProvider(null);
      setIsBookingSuccess(false);
    }, 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Find Your Specialist</h1>
        <p className="text-gray-500 text-lg">Book verified home-care professionals in minutes.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        
        {/* Search & Filter Sidebar */}
        <div className="w-full lg:w-1/4 space-y-8">
          <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-100/50">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Filter size={18} className="text-blue-600" /> Filter Results
            </h3>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Provider Search</label>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input 
                    type="text" 
                    placeholder="Search name or skill..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-transparent rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-sm"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Your Location</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input 
                    type="text" 
                    placeholder="Lahore, Pakistan" 
                    disabled
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-transparent rounded-2xl text-sm"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-100/50">
            <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-6">Specialty Categories</h3>
            <div className="space-y-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`w-full flex items-center justify-between px-5 py-4 rounded-2xl transition-all ${
                    category === cat 
                      ? 'bg-blue-600 text-white shadow-xl shadow-blue-200' 
                      : 'bg-gray-50 text-gray-600 hover:bg-white hover:shadow-lg'
                  }`}
                >
                  <span className="text-sm font-bold">{cat}</span>
                  <ChevronRight size={16} className={category === cat ? 'text-white' : 'text-gray-300'} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main List */}
        <div className="w-full lg:w-3/4">
          <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
            <h2 className="text-xl font-bold text-gray-900">
              {filteredProviders.length} Specialists Available
            </h2>
            <div className="flex gap-3 w-full sm:w-auto">
              <button className="flex-grow sm:flex-grow-0 flex items-center justify-center gap-2 px-6 py-3 bg-white border border-gray-100 rounded-2xl text-xs font-bold text-gray-600 hover:shadow-lg transition-all">
                <Navigation size={14} /> Sort by Proximity
              </button>
              <button className="flex-grow sm:flex-grow-0 flex items-center justify-center gap-2 px-6 py-3 bg-white border border-gray-100 rounded-2xl text-xs font-bold text-gray-600 hover:shadow-lg transition-all">
                <Star size={14} /> Top Rated
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProviders.map((provider) => (
              <div 
                key={provider.id}
                className="group relative bg-white rounded-[2.5rem] border border-gray-100 p-8 hover:shadow-2xl hover:shadow-blue-100/50 hover:-translate-y-2 transition-all duration-500"
              >
                <div className="flex justify-between items-start mb-8">
                  <div className="flex items-center gap-5">
                    <div className="relative">
                      <img 
                        src={`https://picsum.photos/seed/${provider.id}/200/200`} 
                        alt={provider.name} 
                        className="w-20 h-20 rounded-3xl object-cover ring-4 ring-gray-50 transition-transform group-hover:scale-105"
                      />
                      {provider.isVerified && (
                        <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-1 shadow-lg ring-1 ring-blue-50">
                          <CheckCircle2 size={22} className="text-blue-600 fill-white" />
                        </div>
                      )}
                    </div>
                    <div>
                      <h3 className="font-extrabold text-gray-900 text-lg mb-1 leading-tight">{provider.name}</h3>
                      <p className="text-[11px] text-blue-600 font-bold uppercase tracking-widest">{provider.specialization}</p>
                      <div className="flex items-center gap-1.5 mt-3">
                        <Star size={16} className="text-amber-400 fill-amber-400" />
                        <span className="text-sm font-bold text-gray-900">{provider.rating}</span>
                        <span className="text-xs text-gray-400">(480+ visits)</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 mb-10">
                  <div className="flex items-center gap-3 text-sm text-gray-500 font-medium">
                    <MapPin size={18} className="text-gray-300" />
                    {provider.location}
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-500 font-medium">
                    <Navigation size={18} className="text-gray-300" />
                    {provider.distance} from your location
                  </div>
                </div>

                <div className="flex items-center justify-between mb-8 p-4 bg-gray-50 rounded-3xl">
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Base Rate</p>
                    <p className="text-xl font-black text-gray-900">PKR {provider.hourlyRate}<span className="text-[10px] font-bold text-gray-400 uppercase"> / hr</span></p>
                  </div>
                  <div className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    provider.isAvailable ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'
                  }`}>
                    {provider.isAvailable ? 'Available Now' : 'Currently Busy'}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button 
                    onClick={() => setSelectedProvider(provider)}
                    disabled={!provider.isAvailable}
                    className={`flex-grow py-4 rounded-2xl font-bold text-white transition-all shadow-xl ${
                      provider.isAvailable 
                        ? 'bg-blue-600 hover:bg-blue-700 hover:shadow-blue-200' 
                        : 'bg-gray-300 cursor-not-allowed'
                    }`}
                  >
                    Instant Booking
                  </button>
                  <button className="px-5 bg-gray-50 text-gray-400 rounded-2xl hover:bg-blue-50 hover:text-blue-600 transition-all">
                    <Heart size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {selectedProvider && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-md" onClick={() => !isBookingSuccess && setSelectedProvider(null)} />
          <div className="relative bg-white w-full max-w-xl rounded-[3rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
            {isBookingSuccess ? (
              <div className="p-16 text-center animate-in slide-in-from-bottom-4">
                <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
                  <CheckCircle2 size={48} />
                </div>
                <h2 className="text-3xl font-black text-gray-900 mb-4">Visit Requested!</h2>
                <p className="text-gray-500 font-medium">Dr. {selectedProvider.name.split(' ').pop()} has been notified. They will confirm your booking shortly.</p>
              </div>
            ) : (
              <div className="p-10">
                <div className="flex justify-between items-start mb-10">
                  <div>
                    <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Confirm Booking</h2>
                    <p className="text-gray-500 font-medium">Review appointment details</p>
                  </div>
                  <button onClick={() => setSelectedProvider(null)} className="p-3 text-gray-400 hover:bg-gray-50 rounded-2xl">
                    <X size={24} />
                  </button>
                </div>

                <div className="space-y-8">
                  <div className="flex items-center gap-6 p-6 bg-blue-50 rounded-[2rem] border border-blue-100">
                    <img src={`https://picsum.photos/seed/${selectedProvider.id}/100/100`} className="w-16 h-16 rounded-2xl object-cover" alt="" />
                    <div>
                      <p className="font-bold text-blue-900 text-lg leading-tight">{selectedProvider.name}</p>
                      <p className="text-xs text-blue-600 font-bold uppercase tracking-widest">{selectedProvider.specialization}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Select Visit Date</label>
                      <div className="relative">
                        <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-500" size={18} />
                        <input type="date" className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-blue-500" defaultValue="2025-11-14" />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Time Slot</label>
                      <div className="relative">
                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-500" size={18} />
                        <select className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-blue-500 appearance-none">
                          <option>10:00 AM</option>
                          <option>02:00 PM</option>
                          <option>06:30 PM</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="p-8 bg-gray-900 rounded-[2.5rem] text-white">
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-gray-400 font-bold text-xs uppercase tracking-widest">Total Payment</span>
                      <span className="text-2xl font-black">PKR {selectedProvider.hourlyRate}</span>
                    </div>
                    <div className="flex gap-4 items-center p-4 bg-white/10 rounded-2xl mb-8">
                      <Shield size={20} className="text-blue-400" />
                      <p className="text-[11px] text-gray-300 leading-relaxed">
                        Funds are held securely and only released to the provider after you confirm the successful visit.
                      </p>
                    </div>
                    <button 
                      onClick={handleConfirmBooking}
                      className="w-full py-5 bg-blue-600 text-white font-black rounded-2xl hover:bg-blue-500 transition-all shadow-2xl shadow-blue-500/20"
                    >
                      Authorize Booking
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingSystem;
