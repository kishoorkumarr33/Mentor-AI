
import React, { useState, useEffect, useRef } from 'react';

interface TerminalProps {
  content: string;
}

const Terminal: React.FC<TerminalProps> = ({ content }) => {
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDisplayText('');
    setIsTyping(true);
    let i = 0;
    const interval = setInterval(() => {
      if (i < content.length) {
        setDisplayText(prev => prev + content.charAt(i));
        i++;
      } else {
        setIsTyping(false);
        clearInterval(interval);
      }
    }, 2);

    return () => clearInterval(interval);
  }, [content]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [displayText]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(content);
  };

  const highlightText = (text: string) => {
    // Split by lines to process headers and rows correctly
    const lines = text.split('\n');
    return lines.map((line, idx) => {
      // Highlight table headers
      if (line.includes('PORT') && line.includes('STATE') && line.includes('SERVICE')) {
        return <div key={idx} className="text-cyan-400 font-bold border-b border-gray-800 mb-1">{line}</div>;
      }
      
      // Highlight scan target lines
      if (line.startsWith('Nmap scan report for')) {
        return <div key={idx} className="text-blue-400 font-semibold mt-2">{line}</div>;
      }

      // Highlight NSE Script outputs
      if (line.trim().startsWith('|') || line.trim().startsWith('|_')) {
        return <div key={idx} className="text-indigo-400 italic pl-2 opacity-90">{line}</div>;
      }

      // Process port states
      let styledLine: React.ReactNode = line;
      if (line.match(/\d+\/\w+\s+open/)) {
        styledLine = (
          <span>
            {line.split('open').map((part, pIdx, arr) => (
              <React.Fragment key={pIdx}>
                {part}
                {pIdx < arr.length - 1 && <span className="text-green-400 font-bold">open</span>}
              </React.Fragment>
            ))}
          </span>
        );
      } else if (line.match(/\d+\/\w+\s+closed/)) {
        styledLine = (
          <span className="opacity-60 italic">
             {line.split('closed').map((part, pIdx, arr) => (
              <React.Fragment key={pIdx}>
                {part}
                {pIdx < arr.length - 1 && <span className="text-red-500 font-bold">closed</span>}
              </React.Fragment>
            ))}
          </span>
        );
      } else if (line.match(/\d+\/\w+\s+filtered/)) {
        styledLine = (
          <span>
             {line.split('filtered').map((part, pIdx, arr) => (
              <React.Fragment key={pIdx}>
                {part}
                {pIdx < arr.length - 1 && <span className="text-yellow-500 font-bold">filtered</span>}
              </React.Fragment>
            ))}
          </span>
        );
      }

      return <div key={idx}>{styledLine}</div>;
    });
  };

  return (
    <div className="bg-[#0f1115] rounded-lg border border-gray-800 overflow-hidden terminal-glow my-4 font-mono text-[11px] md:text-sm shadow-2xl">
      <div className="bg-[#1a1d24] px-4 py-2 flex items-center justify-between border-b border-gray-800">
        <div className="flex space-x-1.5 md:space-x-2">
          <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-red-500/50"></div>
          <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-yellow-500/50"></div>
          <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-green-500/50"></div>
        </div>
        <div className="text-gray-500 text-[9px] md:text-[10px] uppercase tracking-widest font-bold">Secure Terminal v1.0</div>
        <button 
          onClick={copyToClipboard}
          className="text-gray-400 hover:text-white transition-colors"
          title="Copy to clipboard"
        >
          <i className="fa-regular fa-copy text-xs"></i>
        </button>
      </div>
      <div 
        ref={scrollRef}
        className="p-3 md:p-5 min-h-[80px] max-h-[400px] md:max-h-[500px] overflow-y-auto overflow-x-auto whitespace-pre md:whitespace-pre-wrap text-gray-300 leading-relaxed bg-black/20 custom-scrollbar"
      >
        <span className="text-blue-400 mr-2 font-bold">$</span>
        {isTyping ? displayText : highlightText(content)}
        {isTyping && <span className="inline-block w-2 h-4 bg-green-400 ml-1 animate-pulse align-middle"></span>}
      </div>
    </div>
  );
};

export default Terminal;
