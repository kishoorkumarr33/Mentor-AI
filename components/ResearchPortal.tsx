
import React from 'react';
import { GEMINI_EXTERNAL_URL, EXTERNAL_LABS } from '../constants';

const ResearchPortal: React.FC = () => {
  return (
    <div className="p-8 h-full bg-[#0d0e12] overflow-y-auto custom-scrollbar">
      <header className="mb-12 text-center max-w-3xl mx-auto">
        <div className="inline-block px-3 py-1 bg-green-500/10 text-green-500 text-[10px] font-bold uppercase tracking-widest rounded-full mb-4 border border-green-500/20">
          Advanced Study Ecosystem
        </div>
        <h2 className="text-4xl font-black text-white mb-4 italic uppercase">Research & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Training Hub</span></h2>
        <p className="text-gray-400 leading-relaxed">
          While MentorAI focuses on specialized Linux labs, true mastery requires multi-disciplinary research and diverse hands-on targets.
        </p>
      </header>

      <div className="max-w-6xl mx-auto space-y-16 pb-20">
        {/* Gemini Research Section */}
        <section>
          <div className="bg-gradient-to-br from-[#1a1d24] to-[#0a0a0b] border border-gray-800 rounded-[2.5rem] p-10 relative overflow-hidden group hover:border-blue-500/40 transition-all duration-500 shadow-2xl">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 blur-[100px] pointer-events-none group-hover:bg-blue-500/10 transition-all"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
              <div className="w-24 h-24 md:w-32 md:h-32 bg-white rounded-3xl flex items-center justify-center p-6 shadow-[0_0_30px_rgba(255,255,255,0.1)] shrink-0 transition-transform group-hover:scale-105 duration-500">
                 <svg viewBox="0 0 24 24" className="w-full h-full text-blue-600 fill-current">
                   <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                 </svg>
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center space-x-2 mb-3 justify-center md:justify-start">
                   <span className="text-[10px] font-black text-blue-500 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">PARTNER RESOURCE</span>
                   <h3 className="text-3xl font-bold text-white">Google Gemini App</h3>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-8">
                  Launch the full Google Gemini experience for cross-disciplinary cybersecurity study. Analyze historical breaches, synthesize attack vectors, and visualize complex infrastructure.
                </p>
                
                <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                  <a 
                    href={GEMINI_EXTERNAL_URL} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-white text-black px-8 py-3 rounded-xl font-bold hover:bg-gray-200 transition-all flex items-center gap-3 shadow-[0_0_20px_rgba(255,255,255,0.15)] active:scale-95"
                  >
                    <i className="fa-solid fa-brain text-xs"></i>
                    <span>Initialize Deep Research</span>
                  </a>
                  <div className="flex items-center gap-2 px-4 py-3 bg-white/5 rounded-xl border border-white/10 text-[10px] text-gray-500 font-mono uppercase tracking-widest">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></div>
                    Theoretical Analysis
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Hands-on Platforms Section */}
        <section>
          <div className="flex items-center space-x-6 mb-8">
            <h3 className="text-xs font-black text-gray-500 uppercase tracking-[0.4em]">Hands-On Training Platforms</h3>
            <div className="h-[1px] flex-1 bg-gray-800/50"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {EXTERNAL_LABS.map((lab, idx) => (
              <a
                key={idx}
                href={lab.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-[#1a1d24] border border-gray-800 p-8 rounded-3xl hover:border-gray-600 transition-all duration-300 flex flex-col h-full"
              >
                <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${lab.color} opacity-0 group-hover:opacity-5 blur-[40px] transition-opacity duration-500`}></div>
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-6">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${lab.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                      <i className={`fa-solid ${lab.icon} text-xl`}></i>
                    </div>
                    <i className="fa-solid fa-up-right-from-square text-[10px] text-gray-700 group-hover:text-gray-400 transition-colors"></i>
                  </div>
                  
                  <h4 className="text-lg font-bold text-white mb-2">{lab.name}</h4>
                  <p className="text-gray-400 text-xs leading-relaxed flex-1">
                    {lab.desc}
                  </p>
                  
                  <div className="mt-6 pt-6 border-t border-gray-800/50 flex items-center text-[10px] font-black text-gray-600 group-hover:text-white transition-colors uppercase tracking-widest">
                    <span>Explore Lab</span>
                    <i className="fa-solid fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Advanced Study Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
           <div className="bg-[#1a1d24]/40 border border-gray-800 p-8 rounded-3xl hover:border-gray-700 transition-all group">
              <div className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center text-gray-400 mb-4 group-hover:text-white transition-colors">
                <i className="fa-solid fa-landmark"></i>
              </div>
              <h4 className="text-white font-bold mb-2">Theoretical Foundations</h4>
              <p className="text-gray-500 text-xs leading-relaxed">Study cryptographic principles, complex BGP protocols, and international cyber legislation with Gemini's reasoning engine.</p>
           </div>
           <div className="bg-[#1a1d24]/40 border border-gray-800 p-8 rounded-3xl hover:border-gray-700 transition-all group">
              <div className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center text-gray-400 mb-4 group-hover:text-white transition-colors">
                <i className="fa-solid fa-file-contract"></i>
              </div>
              <h4 className="text-white font-bold mb-2">Compliance Strategy</h4>
              <p className="text-gray-500 text-xs leading-relaxed">Map technical findings to professional frameworks like ISO 27001, NIST, and SOC2 for enterprise-grade defensive architecture.</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ResearchPortal;
