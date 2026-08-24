import React from 'react';
import { ShieldCheck, Activity, BrainCircuit, Sparkles, AlertTriangle, BookOpen, GraduationCap, Lock } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  onOpenTutor: () => void;
  liveModelMode: boolean;
  totalAlertsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onOpenTutor,
  liveModelMode,
  totalAlertsCount
}) => {
  return (
    <header className="bg-[#0F1219] border-b border-slate-800 sticky top-0 z-40 text-slate-300">
      <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6">
        <div className="flex items-center justify-between h-14">
          {/* Institution & App Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center shadow-md shadow-indigo-900/30">
              <span className="text-white font-bold text-xs tracking-wider">AI</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xs sm:text-sm font-bold text-white tracking-tight uppercase">
                  Multi-Agent Compliance Engine
                </h1>
                <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/30">
                  TIER-2 BANK
                </span>
              </div>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest leading-none mt-0.5">
                Meridian Global Capital &bull; 4-Agent Surveillance Grid
              </p>
            </div>
          </div>

          {/* Real-time System Telemetry & Quick Action */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Current Phase */}
            <div className="hidden lg:flex flex-col items-end">
              <span className="text-[9px] text-slate-500 uppercase font-bold tracking-wider">Current Phase</span>
              <span className="text-xs font-mono text-indigo-400 font-bold">Day 07 / 15: A2A Inter-Protocols</span>
            </div>

            <div className="hidden lg:block h-7 w-[1px] bg-slate-800"></div>

            {/* Live Status */}
            <div className="flex items-center gap-2 px-2.5 py-1 rounded bg-[#11151C] border border-slate-800">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-xs font-mono text-emerald-400 uppercase font-bold hidden sm:inline">System Active</span>
              <span className="text-[10px] text-slate-500 hidden md:inline">|</span>
              <span className="text-[10px] font-mono text-slate-400 hidden md:inline">4 Agents Online</span>
            </div>

            {/* AI Engine Badge */}
            <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#11151C] border border-slate-800 text-xs">
              <BrainCircuit className="w-3.5 h-3.5 text-indigo-400" />
              <span className="text-[10px] font-mono text-slate-400">Gemini 3.7 Flash</span>
            </div>

            {/* Compliance Tutor Button */}
            <button
              onClick={onOpenTutor}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-950 transition cursor-pointer"
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">AI Tutor & Research</span>
              <span className="sm:hidden">Tutor</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
