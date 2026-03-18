
import React from 'react';
import { AppSection } from '../types';

interface HomeProps {
  onNavigate: (section: AppSection) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const sectors = [
    {
      id: AppSection.CHAT,
      title: 'AI Assistant',
      desc: 'Tactical guidance and interactive learning.',
      icon: 'fa-user-ninja',
      color: 'from-green-500 to-emerald-600',
      tag: 'CORE AI'
    },
    {
      id: AppSection.TOOLS,
      title: 'Arsenal',
      desc: 'Simulate Nmap, Metasploit, and more.',
      icon: 'fa-toolbox',
      color: 'from-blue-500 to-indigo-600',
      tag: 'SIMULATOR'
    },
    {
      id: AppSection.LEARNING,
      title: 'Curriculum',
      desc: 'Structured paths for skill progression.',
      icon: 'fa-graduation-cap',
      color: 'from-purple-500 to-violet-600',
      tag: 'ACADEMY'
    },
    {
      id: AppSection.INTELLIGENCE,
      title: 'Intel Hub',
      desc: 'Code audits and log analysis.',
      icon: 'fa-brain',
      color: 'from-cyan-500 to-blue-600',
      tag: 'ANALYTICS'
    },
    {
      id: AppSection.AUTOMATION,
      title: 'Automation',
      desc: 'Bash & Python workflow templates.',
      icon: 'fa-code',
      color: 'from-amber-500 to-orange-600',
      tag: 'SCRIPTS'
    },
    {
      id: AppSection.RESOURCES,
      title: 'Research',
      desc: 'Deep study with Google Gemini.',
      icon: 'fa-earth-americas',
      color: 'from-red-500 to-rose-600',
      tag: 'EXTERNAL'
    }
  ];

  return (
    <div className="flex-1 overflow-y-auto bg-[#0d0e12] custom-scrollbar">
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 px-8 overflow-hidden">
        {/* Animated Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
          <div className="absolute top-[-10%] left-[20%] w-[40rem] h-[40rem] bg-green-500/10 blur-[120px] rounded-full animate-pulse"></div>
          <div className="absolute bottom-[-10%] right-[20%] w-[35rem] h-[35rem] bg-blue-500/10 blur-[120px] rounded-full animate-pulse [animation-delay:1s]"></div>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex flex-col items-center text-center">
            {/* Logo Graphic Implementation */}
            <div className="relative mb-8 group">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500 via-blue-500 to-purple-600 blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
              <div className="relative flex items-center justify-center p-1 bg-gradient-to-br from-gray-700 to-gray-900 rounded-[2.5rem] shadow-2xl border border-white/5">
                <div className="bg-[#0a0a0b] px-12 py-8 rounded-[2.4rem] flex items-center space-x-8">
                  <div className="flex flex-col items-center">
                     <i className="fa-solid fa-microchip text-5xl text-transparent bg-clip-text bg-gradient-to-b from-green-400 to-emerald-600 mb-2"></i>
                     <span className="text-xs font-black text-green-500/50 tracking-[0.3em]">SYNTHETIC</span>
                  </div>
                  <div className="h-16 w-[1px] bg-gradient-to-b from-transparent via-gray-800 to-transparent"></div>
                  <div className="flex flex-col items-center">
                     <i className="fa-solid fa-user-secret text-5xl text-transparent bg-clip-text bg-gradient-to-b from-blue-400 to-purple-600 mb-2"></i>
                     <span className="text-xs font-black text-purple-500/50 tracking-[0.3em]">OPERATOR</span>
                  </div>
                </div>
              </div>
            </div>

            <h1 className="text-6xl font-black text-white tracking-tighter italic uppercase mb-4">
              Mentor <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-blue-500 to-purple-500">AI</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl leading-relaxed mb-10">
              The premier AI-driven environment for offensive security training, defensive engineering, and professional cybersecurity reporting.
            </p>

            <div className="flex items-center space-x-6">
              <button 
                onClick={() => onNavigate(AppSection.CHAT)}
                className="bg-white text-black px-10 py-4 rounded-2xl font-black hover:bg-gray-200 transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)] active:scale-95 flex items-center space-x-3 uppercase tracking-wider text-sm"
              >
                <span>Initialize Mission</span>
                <i className="fa-solid fa-bolt"></i>
              </button>
              <button 
                onClick={() => onNavigate(AppSection.LEARNING)}
                className="bg-white/5 text-white border border-white/10 px-10 py-4 rounded-2xl font-black hover:bg-white/10 transition-all active:scale-95 uppercase tracking-wider text-sm"
              >
                View Academy
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access Sectors */}
      <section className="px-8 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xs font-black text-gray-500 uppercase tracking-[0.4em]">Operational Sectors</h2>
            <div className="h-[1px] flex-1 bg-gray-800/50 mx-6"></div>
            <span className="text-[10px] font-mono text-green-500 bg-green-500/10 px-3 py-1 rounded-full border border-green-500/20">ALL SYSTEMS NOMINAL</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sectors.map((sector) => (
              <button
                key={sector.id}
                onClick={() => onNavigate(sector.id)}
                className="group relative bg-[#1a1d24]/50 border border-gray-800 p-8 rounded-[2rem] text-left hover:border-gray-600 transition-all duration-300 overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${sector.color} opacity-0 group-hover:opacity-10 blur-[60px] transition-opacity duration-500`}></div>
                
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-6">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${sector.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                      <i className={`fa-solid ${sector.icon} text-2xl`}></i>
                    </div>
                    <span className="text-[10px] font-black text-gray-600 bg-gray-900 px-3 py-1 rounded-full group-hover:text-white transition-colors">
                      {sector.tag}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-2">{sector.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-2">
                    {sector.desc}
                  </p>
                  
                  <div className="flex items-center text-xs font-bold text-gray-500 group-hover:text-white transition-colors">
                    <span>ACCESS SECTOR</span>
                    <i className="fa-solid fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Footer System Status */}
      <footer className="px-8 py-10 border-t border-gray-800/50 bg-[#0a0a0b]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-6">
             <div className="flex flex-col">
                <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Environment</span>
                <span className="text-sm font-bold text-white">Local Lab Segment 1</span>
             </div>
             <div className="w-[1px] h-8 bg-gray-800"></div>
             <div className="flex flex-col">
                <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Uptime</span>
                <span className="text-sm font-bold text-white font-mono">99.998%</span>
             </div>
          </div>

          <div className="flex items-center space-x-3 text-gray-500 text-xs">
            <i className="fa-solid fa-shield-halved text-green-500"></i>
            <span>Authorized Educational Use Only. See Rules of Engagement.</span>
          </div>

          <div className="flex space-x-4">
             <button className="text-gray-500 hover:text-white transition-colors">
                <i className="fa-brands fa-github text-xl"></i>
             </button>
             <button className="text-gray-500 hover:text-white transition-colors">
                <i className="fa-brands fa-discord text-xl"></i>
             </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
