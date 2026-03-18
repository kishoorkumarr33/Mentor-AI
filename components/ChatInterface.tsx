
import React, { useState, useRef, useEffect } from 'react';
import { geminiService } from '../services/geminiService';
import { Message, ChatRole } from '../types';
import Terminal from './Terminal';

const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: ChatRole.ASSISTANT,
      content: "Hello, Operator. I am your advanced CyberSecure AI Assistant and Technical Tutor. \n\nI am equipped to provide deep technical insights, academic explanations, and secure code generation across Python, C++, Java, Bash, and more. Whether you're here to master our 7-module cybersecurity curriculum or need help debugging complex infrastructure, I am ready. \n\nWhat is our technical objective for today?",
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      role: ChatRole.USER,
      content: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const history = messages.map(m => ({
      role: m.role === ChatRole.USER ? 'user' : 'model',
      parts: [{ text: m.content }]
    }));

    try {
      const response = await geminiService.sendMessage(input, history);
      
      const aiMessage: Message = {
        role: ChatRole.ASSISTANT,
        content: response,
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const renderContent = (content: string) => {
    // Basic regex to identify code blocks and render them in the Terminal component
    const parts = content.split(/(\`\`\`[\s\S]*?\`\`\`)/g);
    
    return parts.map((part, index) => {
      if (part.startsWith('```')) {
        const match = part.match(/\`\`\`(?:\w+)?\n([\s\S]*?)\`\`\`/);
        const code = match ? match[1] : part.slice(3, -3);
        return <Terminal key={index} content={code.trim()} />;
      }
      return <div key={index} className="whitespace-pre-wrap mb-2 text-sm md:text-base">{part}</div>;
    });
  };

  return (
    <div className="flex flex-col h-full bg-[#0d0e12]">
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 custom-scrollbar">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === ChatRole.USER ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[92%] md:max-w-[85%] rounded-2xl p-4 md:p-5 ${
              m.role === ChatRole.USER 
                ? 'bg-green-600 text-white shadow-lg' 
                : 'bg-[#1a1d24] text-gray-200 border border-gray-800 shadow-xl'
            }`}>
              <div className="flex items-center space-x-2 mb-2">
                <i className={`fa-solid ${m.role === ChatRole.USER ? 'fa-user' : 'fa-robot'} text-xs opacity-50`}></i>
                <span className="text-[10px] uppercase font-bold tracking-wider opacity-50">
                  {m.role === ChatRole.USER ? 'Field Operator' : 'Technical Tutor'}
                </span>
              </div>
              <div className="text-sm leading-relaxed">
                {renderContent(m.content)}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-[#1a1d24] rounded-2xl p-5 border border-gray-800">
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 md:p-6 bg-[#0a0a0b] border-t border-gray-800">
        <div className="relative max-w-4xl mx-auto flex items-end space-x-3">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey && window.innerWidth > 768) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Command or inquiry..."
            className="flex-1 bg-[#111113] text-white border border-gray-800 rounded-xl px-4 py-3 md:py-4 pr-1 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all resize-none min-h-[50px] max-h-[150px] shadow-inner text-sm"
            rows={1}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className={`shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
              !input.trim() || isLoading 
                ? 'bg-gray-800 text-gray-500' 
                : 'bg-green-500 text-black hover:bg-green-400 shadow-[0_0_15px_rgba(34,197,94,0.3)]'
            }`}
          >
            <i className="fa-solid fa-paper-plane"></i>
          </button>
        </div>
        <p className="hidden md:block text-center text-[10px] text-gray-600 mt-3 font-mono">
          SECURE CONNECTION: LAB ENVIRONMENT ACTIVE. UNAUTHORIZED OPERATIONS ARE PROHIBITED.
        </p>
      </div>
    </div>
  );
};

export default ChatInterface;
