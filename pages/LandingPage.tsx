
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Heart, 
  MapPin, 
  Stethoscope, 
  MessageSquareText, 
  ShieldCheck, 
  Clock,
  Smartphone
} from 'lucide-react';

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4">
      {icon}
    </div>
    <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
  </div>
);

const LandingPage: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 lg:pt-32 lg:pb-24 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium bg-blue-100 text-blue-800 mb-8">
            <span className="relative flex h-2 w-2 mr-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Next-Gen Health Solutions
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
            Intelligent Healthcare <br />
            <span className="text-blue-600">For Every Home</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-gray-600 mb-10 leading-relaxed">
            Bridging the healthcare gap with AI-driven symptom triage and a robust marketplace for verified home-care professionals.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/assistant"
              className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              Try AI Assistant <ArrowRight size={20} />
            </Link>
            <Link
              to="/booking"
              className="px-8 py-4 bg-white text-blue-600 border border-blue-200 font-semibold rounded-xl hover:bg-blue-50 transition-colors"
            >
              Book a Specialist
            </Link>
          </div>
        </div>
        
        {/* Background Decorative Circles */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-blue-100 rounded-full blur-3xl opacity-50 pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-50 pointer-events-none" />
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Active Users', value: '50k+' },
            { label: 'AI Accuracy', value: '94%' },
            { label: 'Network Reach', value: 'Global' },
            { label: 'Verified Staff', value: '5,000+' }
          ].map((stat, idx) => (
            <div key={idx} className="text-center">
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500 uppercase tracking-wide">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Core Platform Modules</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our dual-module solution leverages modern technology to ensure real-time responsiveness and clinical-grade reliability.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<MessageSquareText size={24} />}
              title="Intelligent AI Chatbot"
              description="Multilingual symptom analysis and stigma-free mental health support powered by advanced Large Language Models."
            />
            <FeatureCard 
              icon={<Stethoscope size={24} />}
              title="Home Service Booking"
              description="Discover and book verified nurses, physiotherapists, and specialists for professional home visits."
            />
            <FeatureCard 
              icon={<MapPin size={24} />}
              title="Real-Time Tracking"
              description="Track your provider's arrival in real-time on a secure map, ensuring safety and punctuality for every appointment."
            />
            <FeatureCard 
              icon={<ShieldCheck size={24} />}
              title="Verified Professionals"
              description="Every specialist on our platform undergoes a rigorous document verification and background check process."
            />
            <FeatureCard 
              icon={<Clock size={24} />}
              title="Emergency Triage"
              description="Instant urgency assessment. SmartCare AI detects critical signs and suggests immediate emergency care when needed."
            />
            <FeatureCard 
              icon={<Smartphone size={24} />}
              title="Digital Health History"
              description="Maintain a complete, secure record of your medical history, symptoms, and previous home service appointments."
            />
          </div>
        </div>
      </section>

      {/* Motivation Content Section */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <div className="bg-blue-600 rounded-3xl p-8 text-white relative overflow-hidden">
               <div className="relative z-10">
                <Heart className="w-12 h-12 mb-6" />
                <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
                <p className="text-blue-100 text-lg leading-relaxed mb-6">
                  "Specialized medical care should not be a privilege. SmartCare AI bridges the gap between digital convenience and physical care to make health accessible to everyone."
                </p>
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 bg-white/20 rounded-full flex items-center justify-center font-bold">DR</div>
                  <div>
                    <p className="font-semibold text-white">Dr. Sarah Johnson</p>
                    <p className="text-sm text-blue-200">Chief Medical Officer</p>
                  </div>
                </div>
               </div>
               <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white opacity-10 rounded-full" />
            </div>
          </div>
          <div className="flex-1 space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">Modernizing Global Healthcare</h2>
            <p className="text-gray-600">
              The current healthcare landscape faces significant infrastructure deficits. SmartCare AI introduces a professional ecosystem for healthcare, organizing fragmented markets of home-visiting professionals into a reliable network.
            </p>
            <ul className="space-y-4">
              {[
                "Mitigate accessibility challenges in remote areas",
                "Reduce unnecessary hospital visits and expenses",
                "Provide secure and private mental health support",
                "Ensure centralized accountability for home care"
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="mt-1 flex-shrink-0 w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                    <ShieldCheck size={14} />
                  </div>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
