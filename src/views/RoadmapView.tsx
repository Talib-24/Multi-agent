import React, { useState } from 'react';
import { PART_D_ROADMAP } from '../data/trainingData';
import { Calendar, CheckCircle2, Clock, Award, Layers, FileCode, Sparkles } from 'lucide-react';

export const RoadmapView: React.FC = () => {
  const [selectedPhase, setSelectedPhase] = useState<string>('ALL');

  const phases = [
    'ALL',
    'Phase 1: Ingestion & Taxonomy',
    'Phase 2: Agent Autonomy & A2A',
    'Phase 3: Conflict Resolution & Memory',
    'Phase 4: HITL & SAR Generation',
    'Phase 5: Red Teaming & Validation'
  ];

  const filteredDays = PART_D_ROADMAP.filter((item) => {
    if (selectedPhase === 'ALL') return true;
    return item.phase === selectedPhase;
  });

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-[#11151C] border border-slate-800 rounded p-3 sm:p-4 shadow-md">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded bg-cyan-500/10 text-cyan-400 flex items-center justify-center border border-cyan-500/30">
            <Calendar className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 uppercase">
                PART D
              </span>
              <h2 className="text-xs sm:text-sm font-bold text-white tracking-tight uppercase">
                15-Day Project Methodology & Engineering Roadmap
              </h2>
            </div>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-0.5">
              Structured day-by-day research, engineering, and validation sprints for students and developers
            </p>
          </div>
        </div>
      </div>

      {/* Phase Filter Tabs */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
        {phases.map((phase) => (
          <button
            key={phase}
            onClick={() => setSelectedPhase(phase)}
            className={`px-2.5 py-1 rounded text-xs font-mono whitespace-nowrap transition cursor-pointer ${
              selectedPhase === phase
                ? 'bg-indigo-600 text-white font-bold'
                : 'bg-[#11151C] text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            {phase}
          </button>
        ))}
      </div>

      {/* 15-Day List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filteredDays.map((day) => (
          <div
            key={day.day}
            className="bg-[#11151C] border border-slate-800 rounded p-3.5 shadow-md hover:border-slate-700 transition"
          >
            <div className="flex items-center justify-between mb-1.5 font-mono">
              <span className="font-bold text-[10px] px-1.5 py-0.2 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                DAY {day.day}
              </span>
              <span className="text-[10px] text-slate-500 flex items-center gap-1">
                <Clock className="w-2.5 h-2.5" />
                <span>{day.suggestedHours} Hours</span>
              </span>
            </div>

            <h3 className="text-xs sm:text-sm font-bold text-white mb-0.5">{day.title}</h3>
            <span className="text-[10px] font-mono text-cyan-400 font-semibold block mb-2">{day.phase}</span>

            {/* Objectives */}
            <div className="mb-2.5">
              <span className="text-[9px] font-bold font-mono text-slate-500 uppercase tracking-wider block mb-1">
                Core Objectives
              </span>
              <ul className="space-y-1 text-xs text-slate-300">
                {day.objectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 flex-shrink-0"></span>
                    <span className="leading-relaxed">{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Deliverables */}
            <div className="mb-2 bg-[#0B0E14] p-2.5 rounded border border-slate-800">
              <span className="text-[9px] font-bold font-mono text-emerald-400 uppercase tracking-wider block mb-1">
                Technical Deliverables
              </span>
              <ul className="space-y-1 text-[11px] text-slate-300">
                {day.technicalDeliverables.map((del, i) => (
                  <li key={i} className="flex items-start gap-1.5 font-mono">
                    <FileCode className="w-3 h-3 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Evaluation Rubric */}
            <div className="text-[10px] text-slate-400 bg-[#0B0E14] p-2 rounded border border-slate-800">
              <span className="font-bold text-slate-300 font-mono">Evaluation Metric: </span>
              <span>{day.evaluationRubric}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
