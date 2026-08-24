import React, { useState } from 'react';
import { X, GraduationCap, Send, Sparkles, BrainCircuit, BookOpen, ArrowRight } from 'lucide-react';

interface ComplianceTutorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  role: 'user' | 'assistant';
  text: string;
}

export const ComplianceTutorModal: React.FC<ComplianceTutorModalProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      text: 'Hello! I am your AI Multi-Agent Compliance Tutor powered by Gemini. Ask me any question about agentic system architecture, statutory regulations (SEC, FCA, FINRA, OFAC), Bayesian evidentiary fusion, or the 20 compliance enforcement scenarios.'
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSendMessage = async (e?: React.FormEvent, preset?: string) => {
    if (e) e.preventDefault();
    const query = preset || inputQuery;
    if (!query.trim() || isLoading) return;

    const newMessages: Message[] = [...messages, { role: 'user', text: query }];
    setMessages(newMessages);
    if (!preset) setInputQuery('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/gemini/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: 'Multi-Agent Compliance Systems & Global Banking Regulations',
          userQuestion: query
        })
      });

      if (!res.ok) {
        throw new Error('Failed to get answer from tutor server');
      }

      const data = await res.json();
      setMessages([...newMessages, { role: 'assistant', text: data.explanation }]);
    } catch (err: any) {
      setMessages([
        ...newMessages,
        {
          role: 'assistant',
          text: `Error connecting to Gemini API: ${err.message || 'Please ensure the backend is running.'}`
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const samplePrompts = [
    'How does Bayesian Evidentiary Fusion resolve conflicts between TMA and CSA?',
    'What is Shadow Insider Trading under SEC v. Panuwat?',
    'Why is off-channel WhatsApp chatting a multi-billion dollar compliance violation?',
    'How does RUTA-03 handle OFAC SDN strict-liability overrides?'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-[#11151C] border border-slate-800 rounded max-w-3xl w-full p-4 sm:p-5 text-white shadow-2xl relative my-6 flex flex-col h-[80vh]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3.5 right-3.5 text-slate-400 hover:text-white p-1 rounded hover:bg-slate-800 transition cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-2.5 mb-3 pb-3 border-b border-slate-800">
          <div className="w-8 h-8 rounded bg-teal-500/10 text-teal-400 flex items-center justify-center border border-teal-500/30">
            <GraduationCap className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xs sm:text-sm font-bold text-white uppercase tracking-tight">AI Compliance Tutor & Research Lab</h3>
              <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                Gemini 3.7 Flash
              </span>
            </div>
            <p className="text-[10px] text-slate-500 font-mono">
              Interactive pedagogy for undergraduate, MBA, and engineering compliance researchers
            </p>
          </div>
        </div>

        {/* Chat History Box */}
        <div className="flex-1 overflow-y-auto space-y-2.5 pr-1 scrollbar-thin mb-3">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded p-3 text-xs leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-indigo-600 text-white font-medium'
                    : 'bg-[#0B0E14] border border-slate-800 text-slate-200 font-mono text-[11px]'
                }`}
              >
                {msg.role === 'assistant' && (
                  <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-bold mb-1 font-sans">
                    <Sparkles className="w-3 h-3" />
                    <span>Compliance Expert:</span>
                  </div>
                )}
                <div className="whitespace-pre-wrap">{msg.text}</div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-[#0B0E14] border border-slate-800 rounded p-3 text-[11px] text-slate-400 flex items-center gap-2 font-mono">
                <BrainCircuit className="w-3.5 h-3.5 text-emerald-400 animate-spin" />
                <span>Gemini is synthesizing regulatory statutes & agentic architectural frameworks...</span>
              </div>
            </div>
          )}
        </div>

        {/* Sample Prompt Chips */}
        <div className="mb-2.5">
          <span className="text-[9px] font-bold font-mono text-slate-400 uppercase tracking-wider block mb-1">Sample Research Inquiries:</span>
          <div className="flex flex-wrap gap-1">
            {samplePrompts.map((p, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(undefined, p)}
                className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#0B0E14] hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition cursor-pointer text-left"
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={(e) => handleSendMessage(e)} className="flex items-center gap-2 pt-2 border-t border-slate-800">
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            placeholder="Ask anything about agentic compliance systems, SEC rules, or case studies..."
            className="flex-1 bg-[#0B0E14] border border-slate-800 rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
          />
          <button
            type="submit"
            disabled={isLoading || !inputQuery.trim()}
            className="px-3 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition cursor-pointer disabled:opacity-50 flex items-center gap-1"
          >
            <Send className="w-3 h-3" />
            <span className="hidden sm:inline">Ask</span>
          </button>
        </form>
      </div>
    </div>
  );
};
