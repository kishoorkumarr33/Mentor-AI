
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ChatInterface from './components/ChatInterface';
import ToolSimulator from './components/ToolSimulator';
import AutomationHub from './components/AutomationHub';
import ReportGenerator from './components/ReportGenerator';
import IntelligenceHub from './components/IntelligenceHub';
import ResearchPortal from './components/ResearchPortal';
import Home from './components/Home';
import { AppSection } from './types';
import { SUGGESTED_TASKS, TOOL_CATEGORIES, CURRICULUM } from './constants';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<AppSection>(AppSection.HOME);
  const [activeSimulator, setActiveSimulator] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const handleNavigate = (section: AppSection) => {
    setActiveSection(section);
    setIsSidebarOpen(false); // Close sidebar on mobile after navigation
  };

  const renderSection = () => {
    switch (activeSection) {
      case AppSection.HOME:
        return <Home onNavigate={handleNavigate} />;

      case AppSection.CHAT:
        return <ChatInterface />;
      
      case AppSection.INTELLIGENCE:
        return <IntelligenceHub />;

      case AppSection.RESOURCES:
        return <ResearchPortal />;
      
      case AppSection.LEARNING:
        return (
          <div className="p-4 md:p-8 overflow-y-auto h-full space-y-8 bg-[#0d0e12]">
            <header className="mb-6 md:mb-10 text-center max-w-2xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Learning Curriculum</h2>
              <p className="text-gray-400 text-sm md:text-base">A structured path from Linux fundamentals to advanced penetration testing.</p>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 max-w-6xl mx-auto">
              {CURRICULUM.map((mod) => (
                <div key={mod.id} className="bg-[#1a1d24] border border-gray-800 p-6 md:p-8 rounded-2xl md:rounded-3xl hover:border-green-500/40 transition-all group flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase ${
                        mod.level === 'Beginner' ? 'bg-green-500/10 text-green-500' :
                        mod.level === 'Intermediate' ? 'bg-yellow-500/10 text-yellow-500' :
                        'bg-red-500/10 text-red-500'
                      }`}>
                        {mod.level}
                      </span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{mod.title}</h3>
                    <p className="text-gray-400 text-xs md:text-sm mb-6 leading-relaxed">{mod.description}</p>
                    <div className="flex flex-wrap gap-2 mb-8">
                      {mod.topics.map((t, idx) => (
                        <span key={idx} className="bg-gray-800 text-gray-300 text-[9px] md:text-[10px] px-2 py-1 rounded border border-gray-700">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button 
                    onClick={() => handleNavigate(AppSection.CHAT)}
                    className="w-full bg-green-500 text-black py-3 rounded-xl font-bold hover:bg-green-400 transition-all flex items-center justify-center space-x-2"
                  >
                    <i className="fa-solid fa-graduation-cap"></i>
                    <span>Start Module</span>
                  </button>
                </div>
              ))}
            </div>
            
            <div className="max-w-6xl mx-auto mt-12 bg-blue-500/5 border border-blue-500/20 p-6 md:p-8 rounded-2xl md:rounded-[2rem] flex flex-col md:flex-row items-center gap-6">
              <div className="text-blue-500 text-3xl md:text-4xl">
                <i className="fa-solid fa-lightbulb"></i>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h4 className="text-white font-bold text-lg mb-1">Expand Your Horizons</h4>
                <p className="text-gray-400 text-xs md:text-sm">Need broad theoretical study or historical analysis? Use our official research partner, Google Gemini.</p>
              </div>
              <button 
                onClick={() => handleNavigate(AppSection.RESOURCES)}
                className="w-full md:w-auto bg-blue-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-400 transition-all whitespace-nowrap"
              >
                Go to Research Portal
              </button>
            </div>
          </div>
        );

      case AppSection.TOOLS:
        if (activeSimulator) {
          return <ToolSimulator toolName={activeSimulator} onBack={() => setActiveSimulator(null)} />;
        }
        return (
          <div className="p-4 md:p-8 overflow-y-auto h-full space-y-8 bg-[#0d0e12]">
            <header className="mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">The Arsenal</h2>
              <p className="text-gray-400 text-sm md:text-base">Simulate specialized tools in an isolated terminal environment.</p>
            </header>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {TOOL_CATEGORIES.map((cat, idx) => (
                <div key={idx} className="bg-[#1a1d24] border border-gray-800 p-6 rounded-2xl">
                  <h3 className="text-green-400 font-bold mb-4">{cat.name}</h3>
                  <ul className="space-y-2">
                    {cat.tools.map((tool, tIdx) => (
                      <li 
                        key={tIdx} 
                        onClick={() => setActiveSimulator(tool)}
                        className="flex items-center space-x-3 text-gray-300 hover:text-white cursor-pointer p-2 rounded-lg hover:bg-gray-800 transition-colors"
                      >
                        <i className="fa-solid fa-terminal text-[10px] text-green-500"></i>
                        <span className="text-sm">{tool}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        );

      case AppSection.LAB:
        return (
          <div className="p-4 md:p-8 overflow-y-auto h-full space-y-8 bg-[#0d0e12]">
             <header className="mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Practice Labs</h2>
              <p className="text-gray-400 text-sm md:text-base">Guided exercises for local VM experimentation.</p>
            </header>
            <div className="space-y-4 max-w-4xl">
              {SUGGESTED_TASKS.map((task, idx) => (
                <div key={idx} className="bg-[#1a1d24] border border-gray-800 p-6 rounded-2xl">
                  <div className="flex justify-between mb-4">
                    <span className="text-[10px] text-blue-400 font-mono uppercase tracking-widest">{task.category}</span>
                    <span className="text-[10px] text-gray-500 font-bold">{task.difficulty}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{task.title}</h3>
                  <p className="text-gray-400 text-sm mb-6">{task.description}</p>
                  <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
                    <button onClick={() => {
                        handleNavigate(AppSection.TOOLS);
                        setActiveSimulator(task.title.split(' ')[0]);
                    }} className="bg-green-500 text-black px-4 py-2 rounded-lg text-xs font-bold hover:bg-green-400 w-full sm:w-auto text-center">Launch Simulation</button>
                    <button onClick={() => handleNavigate(AppSection.REPORTING)} className="bg-gray-800 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-gray-700 w-full sm:w-auto text-center">Write Report</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case AppSection.AUTOMATION:
        return <AutomationHub />;
      
      case AppSection.REPORTING:
        return <ReportGenerator />;

      default:
        return <div className="p-8 text-gray-500">Section placeholder</div>;
    }
  };

  return (
    <div className="flex h-screen bg-[#0a0a0b] overflow-hidden relative">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar - Desktop fixed, Mobile slide-over */}
      <div className={`
        fixed inset-y-0 left-0 z-50 transform lg:relative lg:translate-x-0 transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <Sidebar activeSection={activeSection} setActiveSection={handleNavigate} onClose={() => setIsSidebarOpen(false)} />
      </div>

      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Mobile Header */}
        <div className="lg:hidden flex items-center justify-between px-4 py-3 bg-[#0a0a0b] border-b border-gray-800 shrink-0 z-30">
          <button 
            onClick={toggleSidebar}
            className="text-gray-400 hover:text-white p-2"
          >
            <i className="fa-solid fa-bars text-xl"></i>
          </button>
          
          <div className="flex items-center space-x-2">
            <div className="bg-gradient-to-br from-green-400 to-blue-500 w-8 h-8 rounded flex items-center justify-center text-black">
              <i className="fa-solid fa-mask text-sm"></i>
            </div>
            <h1 className="text-sm font-black text-white italic uppercase tracking-tighter">
              Mentor <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">AI</span>
            </h1>
          </div>
          
          <div className="w-10"></div> {/* Spacer for balance */}
        </div>

        {renderSection()}
      </main>
    </div>
  );
};

export default App;
