
import React from 'react';
import { AppSection } from '../types';

interface SidebarProps {
  activeSection: AppSection;
  setActiveSection: (section: AppSection) => void;
  onClose?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeSection, setActiveSection, onClose }) => {
  const menuItems = [
    { id: AppSection.HOME, icon: 'fa-house', label: 'Dashboard' },
    { id: AppSection.CHAT, icon: 'fa-user-ninja', label: 'AI Assistant' },
    { id: AppSection.INTELLIGENCE, icon: 'fa-brain', label: 'Cyber Intelligence' },
    { id: AppSection.LEARNING, icon: 'fa-graduation-cap', label: 'Learning Paths' },
    { id: AppSection.RESOURCES, icon: 'fa-earth-americas', label: 'Research Portal' },
    { id: AppSection.TOOLS, icon: 'fa-toolbox', label: 'Tool Simulator' },
    { id: AppSection.LAB, icon: 'fa-vial', label: 'Practice Labs' },
    { id: AppSection.AUTOMATION, icon: 'fa-code', label: 'Automation Hub' },
    { id: AppSection.REPORTING, icon: 'fa-file-lines', label: 'Report Builder' },
  ];

  return (
    <div className="w-64 bg-[#0a0a0b] border-r border-gray-800 flex flex-col h-full shrink-0 shadow-2xl lg:shadow-none">
      <div className="p-6 border-b border-gray-800 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-br from-green-400 to-blue-500 w-10 h-10 rounded-lg flex items-center justify-center text-black shadow-[0_0_15px_rgba(34,197,94,0.3)]">
            <i className="fa-solid fa-mask text-xl"></i>
          </div>
          <div className="flex flex-col">
            <h1 className="text-lg font-black tracking-tighter text-white leading-none italic uppercase">
              Mentor <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">AI</span>
            </h1>
            <span className="text-[9px] text-gray-500 font-mono uppercase mt-1 tracking-[0.2em] font-bold">Lab Environment</span>
          </div>
        </div>
        
        {onClose && (
          <button 
            onClick={onClose}
            className="lg:hidden text-gray-500 hover:text-white p-2"
          >
            <i className="fa-solid fa-xmark text-xl"></i>
          </button>
        )}
      </div>
      
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveSection(item.id)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
              activeSection === item.id 
              ? 'bg-gradient-to-r from-green-500/20 to-blue-500/10 border border-green-500/30 text-white font-bold' 
              : 'text-gray-400 hover:bg-[#1a1d24] hover:text-white'
            }`}
          >
            <i className={`fa-solid ${item.icon} text-lg ${activeSection === item.id ? 'text-green-500' : 'group-hover:text-green-400'}`}></i>
            <span className="text-sm">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-800 bg-[#0a0a0b]">
        <div className="bg-[#111113] p-4 rounded-xl border border-gray-800">
          <div className="text-[9px] text-gray-600 mb-2 font-black uppercase tracking-[0.3em]">Security Status</div>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_5px_rgba(34,197,94,1)]"></div>
              <span className="text-[10px] text-gray-400 font-mono">ENCRYPTION: AES-256</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_5px_rgba(59,130,246,1)]"></div>
              <span className="text-[10px] text-gray-400 font-mono">CONNECTION: SECURE</span>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-gray-800 flex items-center justify-between">
             <span className="text-[9px] text-gray-700 font-bold uppercase">Authorized Access</span>
             <i className="fa-solid fa-fingerprint text-xs text-green-500"></i>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
