import React, { useState } from 'react';
import { PART_A_TRAINING_MODULES } from '../data/trainingData';
import { BookOpen, CheckCircle, Clock, FileCode, Layers, ShieldCheck, Sparkles, BrainCircuit } from 'lucide-react';

export const TrainingView: React.FC = () => {
  const [selectedModuleId, setSelectedModuleId] = useState(PART_A_TRAINING_MODULES[0].id);

  const selectedModule =
    PART_A_TRAINING_MODULES.find((m) => m.id === selectedModuleId) || PART_A_TRAINING_MODULES[0];

  return (
    <div className="space-y-4">
      {/* Header Banner */}
      <div className="bg-[#11151C] border border-slate-800 rounded p-3 sm:p-4 shadow-md">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded bg-blue-500/10 text-blue-400 flex items-center justify-center border border-blue-500/30">
            <BookOpen className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/30 uppercase">
                PART A
              </span>
              <h2 className="text-xs sm:text-sm font-bold text-white tracking-tight uppercase">
                Training Material & Learning Resources
              </h2>
            </div>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-0.5">
              Curated pedagogical curriculum for Undergraduate, MBA, and Engineering researchers in Agentic Compliance AI
            </p>
          </div>
        </div>
      </div>

      {/* Grid: Module Navigation on Left, Deep-Dive Content on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Module Sidebar */}
        <div className="space-y-2">
          {PART_A_TRAINING_MODULES.map((mod, index) => {
            const isSelected = mod.id === selectedModuleId;
            return (
              <button
                key={mod.id}
                onClick={() => setSelectedModuleId(mod.id)}
                className={`w-full text-left p-3 rounded border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-blue-950/40 border-blue-400 ring-1 ring-blue-500/40 text-white'
                    : 'bg-[#11151C] border-slate-800 hover:border-slate-700 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] text-blue-400 font-mono font-bold mb-1">
                  <span>{mod.category}</span>
                  <span className="flex items-center gap-1 text-slate-500">
                    <Clock className="w-2.5 h-2.5" />
                    <span>{mod.readTime}</span>
                  </span>
                </div>
                <h4 className="text-xs font-bold text-white mb-1">{mod.title}</h4>
                <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">{mod.summary}</p>
              </button>
            );
          })}
        </div>

        {/* Selected Module Reader */}
        <div className="lg:col-span-2 bg-[#11151C] border border-slate-800 rounded p-4 shadow-md space-y-4">
          <div>
            <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/30 uppercase">
              {selectedModule.category}
            </span>
            <h3 className="text-base sm:text-lg font-bold text-white mt-1.5 mb-1.5">{selectedModule.title}</h3>
            <p className="text-xs text-slate-300 leading-relaxed bg-[#0B0E14] p-3 rounded border border-slate-800">
              {selectedModule.summary}
            </p>
          </div>

          {/* Key Takeaways */}
          <div>
            <h4 className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>Core Architectural Takeaways</span>
            </h4>
            <div className="space-y-1.5">
              {selectedModule.keyTakeaways.map((takeaway, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-slate-200 bg-[#0B0E14] p-2.5 rounded border border-slate-800">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0"></span>
                  <span className="leading-relaxed">{takeaway}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Deep Dive Section */}
          <div>
            <h4 className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-indigo-400" />
              <span>Engineering & Statutory Deep-Dive</span>
            </h4>
            <div className="bg-[#0B0E14] p-3.5 rounded border border-slate-800 text-xs text-slate-300 whitespace-pre-wrap leading-relaxed font-sans">
              {selectedModule.technicalDeepDive}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
