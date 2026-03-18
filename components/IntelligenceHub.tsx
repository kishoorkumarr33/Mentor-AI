
import React, { useState } from 'react';
import { geminiService, SearchResult } from '../services/geminiService';
import Terminal from './Terminal';

enum IntelModule {
  CODE_AUDIT = 'code_audit',
  LOG_ANALYSIS = 'log_analysis',
  THREAT_MODELING = 'threat_modeling',
  GLOBAL_SEARCH = 'global_search'
}

const IntelligenceHub: React.FC = () => {
  const [activeModule, setActiveModule] = useState<IntelModule>(IntelModule.CODE_AUDIT);
  const [input, setInput] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [searchLinks, setSearchLinks] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!input.trim() || isLoading) return;
    setIsLoading(true);
    setResult(null);
    setSearchLinks([]);

    try {
      if (activeModule === IntelModule.GLOBAL_SEARCH) {
        const res: SearchResult = await geminiService.searchIntel(input);
        setResult(res.text);
        setSearchLinks(res.links);
      } else {
        let prompt = "";
        switch (activeModule) {
          case IntelModule.CODE_AUDIT:
            prompt = `You are a Senior Security Auditor. Analyze the following code snippet for vulnerabilities (e.g., OWASP Top 10, memory leaks, insecure configurations). 
            Provide a detailed report in Markdown format with sections:
            1. "Finding Overview"
            2. "Impact Analysis"
            3. "Remediation (The Patch)"
            
            Code Snippet:
            \`\`\`
            ${input}
            \`\`\``;
            break;
          case IntelModule.LOG_ANALYSIS:
            prompt = `You are a SOC Lead. Analyze these raw security logs for signs of compromise, lateral movement, or policy violations. Identify potential IoCs (Indicators of Compromise).
            Provide a structured response:
            1. "Detected Patterns"
            2. "Risk Level"
            3. "Incident Response Recommendations"
            
            Logs:
            \`\`\`
            ${input}
            \`\`\``;
            break;
          case IntelModule.THREAT_MODELING:
            prompt = `You are a Security Architect. Based on the following infrastructure description, create a STRIDE threat model or suggest a defense-in-depth architecture.
            Description: ${input}`;
            break;
        }
        const response = await geminiService.sendMessage(prompt);
        setResult(response);
      }
    } catch (error) {
      setResult("Error: Analysis failed. Please check your input or connection.");
    } finally {
      setIsLoading(false);
    }
  };

  const renderResult = (content: string) => {
    const parts = content.split(/(\`\`\`[\s\S]*?\`\`\`)/g);
    return parts.map((part, index) => {
      if (part.startsWith('```')) {
        const match = part.match(/\`\`\`(?:\w+)?\n([\s\S]*?)\`\`\`/);
        const code = match ? match[1] : part.slice(3, -3);
        return <Terminal key={index} content={code.trim()} />;
      }
      return <div key={index} className="whitespace-pre-wrap text-sm text-gray-300 leading-relaxed mb-4">{part}</div>;
    });
  };

  return (
    <div className="flex flex-col h-full bg-[#0d0e12] overflow-hidden">
      <div className="p-4 md:p-8 border-b border-gray-800 bg-[#0a0a0b]/50 backdrop-blur-md">
        <h2 className="text-xl md:text-3xl font-bold text-white mb-2 flex items-center space-x-3">
          <i className="fa-solid fa-brain text-green-500"></i>
          <span>Cyber Intelligence Hub</span>
        </h2>
        <p className="text-gray-400 text-xs md:text-sm">Leverage advanced AI reasoning and real-time web grounding for specialized security tasks.</p>
        
        <div className="flex overflow-x-auto custom-scrollbar gap-2 mt-6 pb-2 no-scrollbar">
          {[
            { id: IntelModule.CODE_AUDIT, label: 'Code Auditor', icon: 'fa-file-code' },
            { id: IntelModule.LOG_ANALYSIS, label: 'Log Analyst', icon: 'fa-list-check' },
            { id: IntelModule.THREAT_MODELING, label: 'Threat Modeling', icon: 'fa-sitemap' },
            { id: IntelModule.GLOBAL_SEARCH, label: 'Global Search', icon: 'fa-globe' },
          ].map((mod) => (
            <button
              key={mod.id}
              onClick={() => {
                setActiveModule(mod.id);
                setResult(null);
                setSearchLinks([]);
              }}
              className={`flex items-center space-x-2 px-4 md:px-6 py-2 rounded-xl text-xs md:text-sm font-semibold transition-all shrink-0 ${
                activeModule === mod.id 
                ? 'bg-green-500 text-black shadow-[0_0_20px_rgba(34,197,94,0.3)]' 
                : 'bg-gray-800/50 text-gray-400 hover:text-white hover:bg-gray-800'
              }`}
            >
              <i className={`fa-solid ${mod.icon}`}></i>
              <span>{mod.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="flex flex-col space-y-4">
            <div className="flex items-center justify-between text-[10px] font-bold text-gray-500 uppercase tracking-widest">
              <span>Input Data</span>
              <span>{input.length} characters</span>
            </div>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                activeModule === IntelModule.CODE_AUDIT ? "Paste code snippet to audit..." :
                activeModule === IntelModule.LOG_ANALYSIS ? "Paste raw logs..." :
                activeModule === IntelModule.GLOBAL_SEARCH ? "Enter search query..." :
                "Describe your infrastructure..."
              }
              className="w-full bg-[#1a1d24] border border-gray-800 rounded-2xl p-6 text-gray-300 font-mono text-sm focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all resize-none shadow-inner min-h-[250px] lg:min-h-[400px]"
            />
            <button
              onClick={handleAnalyze}
              disabled={!input.trim() || isLoading}
              className={`w-full py-4 rounded-xl font-bold flex items-center justify-center space-x-3 transition-all ${
                !input.trim() || isLoading
                ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                : 'bg-green-500 text-black hover:bg-green-400 shadow-[0_0_25px_rgba(34,197,94,0.3)]'
              }`}
            >
              {isLoading ? (
                <>
                  <i className="fa-solid fa-circle-notch fa-spin"></i>
                  <span className="text-xs">ANALYZING...</span>
                </>
              ) : (
                <>
                  <i className="fa-solid fa-bolt"></i>
                  <span>RUN ANALYSIS</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-col space-y-4">
            <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Analysis Output</div>
            <div className="bg-[#111113] border border-gray-800 rounded-2xl p-6 md:p-8 shadow-inner min-h-[250px] lg:min-h-[400px] relative">
              {!result && !isLoading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center opacity-30 p-8">
                  <i className="fa-solid fa-microchip text-5xl md:text-6xl mb-4 md:mb-6"></i>
                  <h4 className="text-lg font-bold mb-2">Ready for Analysis</h4>
                  <p className="text-xs max-w-xs leading-relaxed">Submit data on the left to initiate a specialized security audit.</p>
                </div>
              )}
              {isLoading && (
                <div className="space-y-4 animate-pulse">
                  <div className="h-4 bg-gray-800 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-800 rounded w-full"></div>
                  <div className="h-4 bg-gray-800 rounded w-5/6"></div>
                  <div className="h-24 md:h-32 bg-gray-800 rounded w-full mt-6"></div>
                </div>
              )}
              {result && (
                <div className="animate-in fade-in duration-500">
                  {renderResult(result)}
                  
                  {searchLinks.length > 0 && (
                    <div className="mt-8 pt-8 border-t border-gray-800">
                      <h5 className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-4">Sources Found</h5>
                      <div className="space-y-2">
                        {searchLinks.map((chunk, idx) => {
                          const link = chunk.web || chunk.maps;
                          if (!link) return null;
                          return (
                            <a 
                              key={idx} 
                              href={link.uri} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="flex items-center space-x-3 p-3 bg-white/5 rounded-xl border border-white/5 hover:border-blue-500/30 hover:bg-white/10 transition-all group"
                            >
                              <i className={`fa-solid ${chunk.web ? 'fa-link' : 'fa-location-dot'} text-xs text-blue-500`}></i>
                              <span className="text-[10px] md:text-xs text-gray-300 font-medium group-hover:text-white truncate">{link.title || link.uri}</span>
                              <i className="fa-solid fa-arrow-up-right-from-square text-[10px] text-gray-600 ml-auto"></i>
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntelligenceHub;
