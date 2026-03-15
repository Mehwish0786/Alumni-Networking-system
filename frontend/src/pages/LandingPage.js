import React from 'react';
import { Link } from 'react-router-dom';
import { Users, GraduationCap, Briefcase, Calendar, MessageCircle, Award } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-white to-gray-50 py-20 px-4">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2 space-y-8">
            <h1 className="text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
              Vignan Alumni <br/>
              <span className="text-primary">Networking System</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Connecting generations of IT professionals. Build meaningful connections, share experiences, and grow together with the Vignan alumni community.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/register" className="gradient-btn text-lg py-4 px-8">Join the Network</Link>
              <Link to="/about" className="bg-white border border-gray-200 text-gray-700 font-semibold py-4 px-8 rounded-lg hover:bg-gray-50 transition-all">Learn More</Link>
            </div>
            <div className="flex items-center gap-8 pt-4">
              <div>
                <p className="text-3xl font-bold text-gray-900">5k+</p>
                <p className="text-gray-500">Alumni</p>
              </div>
              <div className="border-l border-gray-200 h-10"></div>
              <div>
                <p className="text-3xl font-bold text-gray-900">200+</p>
                <p className="text-gray-500">Companies</p>
              </div>
              <div className="border-l border-gray-200 h-10"></div>
              <div>
                <p className="text-3xl font-bold text-gray-900">1k+</p>
                <p className="text-gray-500">Success Stories</p>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-secondary/10 rounded-full blur-3xl"></div>
              <img 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800" 
                alt="Students" 
                className="relative z-10 rounded-2xl shadow-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white px-4">
        <div className="max-w-7xl mx-auto text-center space-y-4 mb-16">
          <h2 className="text-3xl font-bold text-gray-900">Empowering Our Community</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Explore the features designed to bridge the gap between students, faculty, and our esteemed alumni.</p>
        </div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { icon: <Users />, title: "Alumni Directory", desc: "Connect with seniors and peers across the globe." },
            { icon: <Award />, title: "Mentorship", desc: "Get career guidance from industry veterans." },
            { icon: <Briefcase />, title: "Job Portal", desc: "Exclusive job opportunities and referral paths." },
            { icon: <Calendar />, title: "Events", desc: "Alumni meets, tech talks, and workshops." },
            { icon: <MessageCircle />, title: "Real-time Chat", desc: "Seamless communication for professional networking." },
            { icon: <GraduationCap />, title: "Research Hub", desc: "Collaborate on academic and industry research." }
          ].map((item, idx) => (
            <div key={idx} className="p-8 rounded-2xl border border-gray-100 bg-white card-hover shadow-sm group">
              <div className="w-14 h-14 rounded-xl bg-primary/5 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
