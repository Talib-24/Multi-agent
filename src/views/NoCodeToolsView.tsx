import React from 'react';
import { PART_E_PLATFORM_GUIDE } from '../data/trainingData';
import { VisualWorkflowBuilder } from '../components/VisualWorkflowBuilder';
import { Workflow, Check, X, Shield, Cpu, ExternalLink } from 'lucide-react';

export const NoCodeToolsView: React.FC = () => {
  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-[#11151C] border border-slate-800 rounded p-3 sm:p-4 shadow-md">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded bg-teal-500/10 text-teal-400 flex items-center justify-center border border-teal-500/30">
            <Workflow className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-teal-500/10 text-teal-400 border border-teal-500/30 uppercase">
                PART E
              </span>
              <h2 className="text-xs sm:text-sm font-bold text-white tracking-tight uppercase">
                No-Code Tools & Enterprise Multi-Agent Platforms
              </h2>
            </div>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-0.5">
              Architectural comparison of LangGraph, AutoGen, CrewAI, Palantir Foundry & NICE Actimize for tier-2 banking
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Visual Canvas Builder */}
      <VisualWorkflowBuilder />

      {/* Enterprise Platform Guide Cards */}
      <div className="bg-[#11151C] border border-slate-800 rounded p-4 shadow-md space-y-4">
        <h3 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Cpu className="w-4 h-4 text-teal-400" />
          <span>Multi-Agent Framework Architectural Evaluation</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {PART_E_PLATFORM_GUIDE.map((plat, idx) => (
            <div
              key={idx}
              className="bg-[#0B0E14] p-3.5 rounded border border-slate-800 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <h4 className="text-xs font-bold text-white">{plat.name}</h4>
                  <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-teal-500/10 text-teal-300 border border-teal-500/30">
                    {plat.type}
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 mb-2 font-medium">{plat.primaryUse}</p>

                {/* Pros */}
                <div className="mb-2">
                  <span className="text-[9px] font-bold font-mono text-emerald-400 uppercase tracking-wider block mb-1">
                    Key Strengths
                  </span>
                  <ul className="space-y-1 text-[11px] text-slate-300">
                    {plat.pros.map((p, i) => (
                      <li key={i} className="flex items-start gap-1">
                        <Check className="w-3 h-3 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Cons */}
                <div className="mb-2">
                  <span className="text-[9px] font-bold font-mono text-red-400 uppercase tracking-wider block mb-1">
                    Limitations
                  </span>
                  <ul className="space-y-1 text-[11px] text-slate-400">
                    {plat.cons.map((c, i) => (
                      <li key={i} className="flex items-start gap-1">
                        <X className="w-3 h-3 text-red-400 mt-0.5 flex-shrink-0" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Fit */}
              <div className="mt-2.5 pt-2 border-t border-slate-800 text-[10px] text-teal-300 font-sans">
                {plat.fitForBanking}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
