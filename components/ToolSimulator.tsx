
import React, { useState, useRef, useEffect } from 'react';
import { geminiService } from '../services/geminiService';
import Terminal from './Terminal';

interface HistoryItem {
  id: string;
  cmd: string;
  output: string;
  timestamp: number;
}

interface ToolSimulatorProps {
  toolName: string;
  onBack: () => void;
}

const ToolSimulator: React.FC<ToolSimulatorProps> = ({ toolName, onBack }) => {
  const [command, setCommand] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showHistorySidebar, setShowHistorySidebar] = useState(false);
  const [commandHistoryIndex, setCommandHistoryIndex] = useState(-1);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemsRef = useRef<{ [key: string]: HTMLDivElement | null }>({});

  // Load history from localStorage on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem(`cyber_lab_history_${toolName}`);
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, [toolName]);

  // Save history to localStorage when it changes
  useEffect(() => {
    localStorage.setItem(`cyber_lab_history_${toolName}`, JSON.stringify(history));
  }, [history, toolName]);

  useEffect(() => {
    if (scrollRef.current && !isLoading) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, isLoading]);

  const handleRunCommand = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!command.trim() || isLoading) return;

    const currentCmd = command;
    setCommand('');
    setCommandHistoryIndex(-1);
    setIsLoading(true);

    const simulationPrompt = `Simulate a highly detailed terminal output for the following command: "${currentCmd}". 
    The target is a vulnerable lab machine (IP: 192.168.1.10).
    
    Specific Nmap Formatting Rules:
    1. If the command includes "-sV", ensure the "VERSION" column in the output is populated with specific service names and versions (e.g., Apache httpd 2.4.7, OpenSSH 6.6.1p1).
    2. If the command includes "-sC", include realistic Nmap Scripting Engine (NSE) results. Specifically simulate:
       - "http-title": Display the HTML title of any detected web server.
       - "ssh-hostkey": Display the RSA/ED25519 fingerprints.
       - "smb-os-discovery": If SMB (port 445) is open, show the OS version and computer name.
       - Use standard Nmap script formatting: lines starting with "|" and ending with "|_" (e.g., "|_http-title: Juice Shop").
    3. Make sure to clearly distinguish between 'open', 'closed', and 'filtered' ports in the results table.
    4. Include the typical Nmap header (starting time, report for IP) and footer (Nmap done: 1 IP address scanned).
    
    Structure of Response:
    - First: The raw terminal output inside a triple backtick code block.
    - Second: A section titled "Operator Briefing" explaining the security significance of the findings, focusing on what the scripts revealed.
    - Third: A section titled "Defensive Recommendation" with specific steps to secure the target and mitigate findings from the scripts.
    
    Ensure the output looks like an authentic Linux console session.`;

    try {
      const response = await geminiService.sendMessage(simulationPrompt);
      const newItem: HistoryItem = {
        id: `scan-${Date.now()}`,
        cmd: currentCmd,
        output: response,
        timestamp: Date.now()
      };
      setHistory(prev => [...prev, newItem]);
    } catch (error) {
      const errorItem: HistoryItem = {
        id: `error-${Date.now()}`,
        cmd: currentCmd,
        output: "Error: Failed to simulate command output.",
        timestamp: Date.now()
      };
      setHistory(prev => [...prev, errorItem]);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const nextIndex = commandHistoryIndex + 1;
      if (nextIndex < history.length) {
        const cmd = history[history.length - 1 - nextIndex].cmd;
        setCommand(cmd);
        setCommandHistoryIndex(nextIndex);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIndex = commandHistoryIndex - 1;
      if (nextIndex >= 0) {
        const cmd = history[history.length - 1 - nextIndex].cmd;
        setCommand(cmd);
        setCommandHistoryIndex(nextIndex);
      } else if (nextIndex === -1) {
        setCommand('');
        setCommandHistoryIndex(-1);
      }
    }
  };

  const clearHistory = () => {
    if (window.confirm("Are you sure you want to clear the command history for this session?")) {
      setHistory([]);
      localStorage.removeItem(`cyber_lab_history_${toolName}`);
    }
  };

  const scrollToItem = (id: string) => {
    const element = itemsRef.current[id];
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const renderHistory = () => {
    return history.map((item, index) => (
      <div 
        key={item.id} 
        ref={el => { itemsRef.current[item.id] = el; }}
        className="mb-10 animate-in fade-in slide-in-from-bottom-4 duration-500 scroll-mt-20"
      >
        <div className="flex items-center space-x-3 mb-3 text-gray-500 font-mono text-sm bg-white/5 p-2 rounded-lg border border-white/5">
          <div className="flex space-x-1">
            <span className="text-green-500 font-bold">user@cyber-lab</span>
            <span className="text-gray-400">:</span>
            <span className="text-blue-400 font-semibold">~</span>
          </div>
          <span className="text-gray-600">$</span>
          <span className="text-white font-medium">{item.cmd}</span>
          <div className="flex-1"></div>
          <span className="text-[10px] opacity-30">{new Date(item.timestamp).toLocaleTimeString()}</span>
        </div>
        <div className="pl-4">
          {renderSimulatedOutput(item.output)}
        </div>
      </div>
    ));
  };

  const renderSimulatedOutput = (content: string) => {
    const parts = content.split(/(\`\`\`[\s\S]*?\`\`\`)/g);
    return parts.map((part, index) => {
      if (part.startsWith('```')) {
        const match = part.match(/\`\`\`(?:\w+)?\n([\s\S]*?)\`\`\`/);
        const code = match ? match[1] : part.slice(3, -3);
        return <Terminal key={index} content={code.trim()} />;
      }
      return (
        <div key={index} className="text-sm text-gray-400 mt-4 leading-relaxed space-y-4">
          {part.split('\n\n').map((block, bIdx) => {
            const isDefensive = block.toLowerCase().includes('defensive');
            const isBriefing = block.toLowerCase().includes('operator briefing');
            
            return (
              <div key={bIdx} className={`p-4 rounded-xl border ${
                isDefensive ? 'bg-green-500/5 border-green-500/20' : 
                isBriefing ? 'bg-blue-500/5 border-blue-500/20' : 
                'bg-white/5 border-white/5'
              }`}>
                {block.split('\n').map((line, lIdx) => (
                  <p key={lIdx} className={`
                    ${lIdx === 0 && (isDefensive || isBriefing) ? 'text-white font-bold uppercase tracking-wider text-xs mb-2 flex items-center' : ''}
                    ${isDefensive && lIdx > 0 ? 'text-green-300/80' : ''}
                    ${isBriefing && lIdx > 0 ? 'text-blue-300/80' : ''}
                    ${!isDefensive && !isBriefing ? 'text-gray-400' : ''}
                  `}>
                    {lIdx === 0 && isDefensive && <i className="fa-solid fa-shield-halved mr-2 text-green-500"></i>}
                    {lIdx === 0 && isBriefing && <i className="fa-solid fa-info-circle mr-2 text-blue-500"></i>}
                    {line}
                  </p>
                ))}
              </div>
            );
          })}
        </div>
      );
    });
  };

  return (
    <div className="flex h-full bg-[#0d0e12] overflow-hidden relative">
      {/* Sidebar Overlay for History */}
      {showHistorySidebar && (
        <div className="absolute inset-y-0 right-0 w-80 bg-[#0a0a0b] border-l border-gray-800 z-30 shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
          <div className="p-4 border-b border-gray-800 flex justify-between items-center">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Scan History</h3>
            <button onClick={() => setShowHistorySidebar(false)} className="text-gray-500 hover:text-white">
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {history.length === 0 ? (
              <div className="p-8 text-center text-gray-600 text-xs italic">No scan history recorded.</div>
            ) : (
              history.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollToItem(item.id);
                    setShowHistorySidebar(false);
                  }}
                  className="w-full text-left p-3 rounded-lg hover:bg-white/5 transition-all group"
                >
                  <div className="text-[10px] text-gray-500 font-mono flex justify-between">
                    <span>{new Date(item.timestamp).toLocaleTimeString()}</span>
                    <i className="fa-solid fa-arrow-right opacity-0 group-hover:opacity-100 transition-opacity"></i>
                  </div>
                  <div className="text-xs text-green-500 font-mono truncate mt-1">{item.cmd}</div>
                </button>
              ))
            )}
          </div>
          {history.length > 0 && (
            <div className="p-4 border-t border-gray-800">
              <button 
                onClick={clearHistory}
                className="w-full py-2 text-[10px] font-bold text-red-500/70 hover:text-red-500 uppercase transition-colors"
              >
                Clear All History
              </button>
            </div>
          )}
        </div>
      )}

      <div className="flex-1 flex flex-col h-full">
        <div className="p-4 border-b border-gray-800 bg-[#0a0a0b] flex items-center justify-between shadow-lg z-10">
          <div className="flex items-center space-x-4">
            <button 
              onClick={onBack}
              className="text-gray-400 hover:text-white transition-all flex items-center space-x-2 group"
            >
              <i className="fa-solid fa-arrow-left group-hover:-translate-x-1 transition-transform"></i>
              <span className="text-sm font-medium">Exit Simulator</span>
            </button>
            <div className="h-4 w-[1px] bg-gray-800"></div>
            <div className="flex items-center space-x-2">
              <div className="relative">
                 <i className="fa-solid fa-terminal text-green-500 text-xs"></i>
                 <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"></span>
              </div>
              <h2 className="text-sm font-bold text-white uppercase tracking-widest">{toolName} Session</h2>
            </div>
          </div>
          <div className="flex items-center space-x-4">
             <button 
                onClick={() => setShowHistorySidebar(!showHistorySidebar)}
                className={`flex items-center space-x-2 px-3 py-1 rounded-full border transition-all text-[10px] font-bold ${
                  showHistorySidebar ? 'bg-green-500 text-black border-green-500' : 'bg-black/40 text-gray-400 border-gray-800 hover:border-gray-600'
                }`}
             >
                <i className="fa-solid fa-clock-rotate-left"></i>
                <span>HISTORY ({history.length})</span>
             </button>
             <span className="text-[10px] text-yellow-500 font-bold px-3 py-1 bg-yellow-500/10 border border-yellow-500/20 rounded-full tracking-tighter">SIMULATED ENVIRONMENT</span>
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-8 space-y-4 font-mono scroll-smooth bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.02),transparent)]"
        >
          {history.length === 0 && !isLoading && (
            <div className="h-full flex flex-col items-center justify-center text-center max-w-2xl mx-auto">
              <div className="w-20 h-20 bg-green-500/10 rounded-3xl flex items-center justify-center text-green-500 mb-6 border border-green-500/20 animate-pulse">
                <i className="fa-solid fa-microchip text-4xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Network Scanner Ready</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-8">
                Launch {toolName} scans against internal assets to identify services and potential vulnerabilities. 
                The simulator will provide realistic service versions and defense guidance.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
                {[
                  { cmd: `nmap -sV -sC 192.168.1.10`, desc: 'Script & Version' },
                  { cmd: `nmap -A -T4 10.0.2.15`, desc: 'Aggressive Scan' },
                  { cmd: `nmap -sC -O 172.16.1.1`, desc: 'Default Scripts' }
                ].map((example, i) => (
                  <button 
                    key={i}
                    onClick={() => {
                      setCommand(example.cmd);
                      inputRef.current?.focus();
                    }}
                    className="bg-white/5 border border-gray-800 p-4 rounded-xl hover:border-green-500/50 hover:bg-green-500/5 transition-all text-left group"
                  >
                    <div className="text-[10px] text-green-500 font-bold mb-1 uppercase tracking-widest">{example.desc}</div>
                    <code className="text-xs text-white group-hover:text-green-400">{example.cmd}</code>
                  </button>
                ))}
              </div>
            </div>
          )}
          
          {renderHistory()}

          {isLoading && (
            <div className="flex flex-col space-y-2 p-4 bg-green-500/5 border border-green-500/10 rounded-xl">
              <div className="flex items-center space-x-3 text-green-500 font-mono text-xs">
                <i className="fa-solid fa-spinner fa-spin"></i>
                <span className="tracking-widest animate-pulse">DISCOVERING TARGET... ANALYZING PACKETS...</span>
              </div>
              <div className="w-full h-1 bg-gray-900 rounded-full overflow-hidden">
                 <div className="h-full bg-green-500 animate-[loading_2s_ease-in-out_infinite]" style={{ width: '40%' }}></div>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 bg-[#0a0a0b] border-t border-gray-800">
          <form onSubmit={handleRunCommand} className="relative max-w-5xl mx-auto flex items-center space-x-4">
            <div className="flex-1 relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-green-500 font-mono text-sm pointer-events-none group-focus-within:scale-110 transition-transform">
                $
              </div>
              <input
                ref={inputRef}
                autoFocus
                value={command}
                onKeyDown={handleKeyDown}
                onChange={(e) => {
                  setCommand(e.target.value);
                  setCommandHistoryIndex(-1);
                }}
                placeholder={`Enter ${toolName} command (e.g., nmap -sV -sC 192.168.1.10)...`}
                className="w-full bg-[#111113] text-white border border-gray-800 rounded-xl pl-10 pr-4 py-4 font-mono text-sm focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all placeholder:text-gray-700 shadow-inner"
              />
            </div>
            <button
              type="submit"
              disabled={!command.trim() || isLoading}
              className={`px-8 py-4 rounded-xl font-bold flex items-center space-x-3 transition-all ${
                !command.trim() || isLoading
                  ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                  : 'bg-green-500 text-black hover:bg-green-400 shadow-[0_0_25px_rgba(34,197,94,0.4)] active:scale-95'
              }`}
            >
              <i className="fa-solid fa-play"></i>
              <span>EXECUTE</span>
            </button>
          </form>
        </div>
      </div>
      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(250%); }
        }
      `}</style>
    </div>
  );
};

export default ToolSimulator;
