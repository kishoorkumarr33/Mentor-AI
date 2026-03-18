
import React, { useState } from 'react';
import { AUTOMATION_SCRIPTS } from '../constants';
import Terminal from './Terminal';

const AutomationHub: React.FC = () => {
  const [selectedScript, setSelectedScript] = useState<string | null>(null);

  const script = AUTOMATION_SCRIPTS.find(s => s.id === selectedScript);

  return (
    <div className="p-8 h-full bg-[#0d0e12] overflow-y-auto">
      <header className="mb-10">
        <h2 className="text-3xl font-bold text-white mb-2">Automation Hub</h2>
        <p className="text-gray-400">Streamline your workflow with lab-ready automation templates.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">Available Templates</h3>
          {AUTOMATION_SCRIPTS.map((s) => (
            <button
              key={s.id}
              onClick={() => setSelectedScript(s.id)}
              className={`w-full text-left p-6 rounded-2xl border transition-all ${
                selectedScript === s.id 
                ? 'bg-green-500/10 border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.1)]' 
                : 'bg-[#1a1d24] border-gray-800 hover:border-gray-600'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                  s.language === 'Bash' ? 'bg-blue-500/20 text-blue-400' : 'bg-yellow-500/20 text-yellow-400'
                }`}>
                  {s.language}
                </span>
              </div>
              <h4 className="text-lg font-bold text-white mb-1">{s.name}</h4>
              <p className="text-sm text-gray-400">{s.purpose}</p>
            </button>
          ))}
        </div>

        <div className="bg-[#0a0a0b] border border-gray-800 rounded-3xl p-6 min-h-[400px]">
          {script ? (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">{script.name} Implementation</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Usage: Save this file as <code className="text-green-500">script.{script.language === 'Bash' ? 'sh' : 'py'}</code> and run it within your controlled environment.
                </p>
              </div>
              <Terminal content={script.code} />
              <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-xl">
                 <h5 className="text-blue-400 text-xs font-bold uppercase mb-2">Mentor Insight</h5>
                 <p className="text-sm text-gray-300">
                   This script uses {script.language} to wrap standard tools. It helps ensure consistency in your data gathering phase, making the reporting phase much easier.
                 </p>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 opacity-30">
              <i className="fa-solid fa-code text-6xl mb-4"></i>
              <p>Select a script to view source and usage details.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AutomationHub;
