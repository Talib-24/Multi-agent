import React from 'react';
import { Activity, MessageSquareText, Scale, FileCheck, GitMerge, UserCheck, ShieldAlert, Cpu } from 'lucide-react';
import { AgentId } from '../types/compliance';

interface AgentTopologyGraphProps {
  activeAgent: AgentId | null;
  onSelectAgent: (agentId: AgentId) => void;
  tmaConfidence?: number;
  csaConfidence?: number;
  compositeRisk?: number;
  isSimulating?: boolean;
}

export const AgentTopologyGraph: React.FC<AgentTopologyGraphProps> = ({
  activeAgent,
  onSelectAgent,
  tmaConfidence = 96,
  csaConfidence = 92,
  compositeRisk = 95,
  isSimulating = false
}) => {
  return (
    <div className="bg-[#11151C] border border-slate-800 rounded p-3 sm:p-4 shadow-md relative overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3 pb-2.5 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-indigo-400" />
            <h3 className="text-xs sm:text-sm font-bold text-white tracking-wide uppercase">
              Inter-Agent Communication Topology & Blackboard Bus
            </h3>
          </div>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-0.5">
            FIPA-ACL Semantic routing &bull; Bayesian Evidentiary Fusion &bull; HITL Escalation Channels
          </p>
        </div>
        <div className="flex items-center gap-3 text-[10px] font-mono text-slate-400">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-emerald-400">Live Data Ingest</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
            <span className="text-indigo-400">A2A Message Bus</span>
          </div>
        </div>
      </div>

      {/* Visual Interactive SVG Flow & Node Grid */}
      <div className="relative bg-[#0B0E14] rounded p-3 sm:p-5 border border-slate-800 min-h-[340px] flex items-center justify-center">
        {/* SVG connection lines and animated packet pulses */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#a855f7" stopOpacity="0.8" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          <line x1="20%" y1="30%" x2="50%" y2="50%" stroke="rgba(99, 102, 241, 0.4)" strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1="20%" y1="70%" x2="50%" y2="50%" stroke="rgba(168, 85, 247, 0.4)" strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1="50%" y1="18%" x2="50%" y2="50%" stroke="rgba(245, 158, 11, 0.4)" strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1="50%" y1="50%" x2="80%" y2="35%" stroke="rgba(20, 184, 166, 0.5)" strokeWidth="2" />
          <line x1="80%" y1="35%" x2="80%" y2="75%" stroke="rgba(239, 68, 68, 0.5)" strokeWidth="1.5" strokeDasharray="3 3" />

          {/* Animated data pulses */}
          {isSimulating && (
            <>
              <circle r="3.5" fill="#6366f1">
                <animateMotion dur="1.8s" repeatCount="indefinite" path="M 120 100 L 300 180" />
              </circle>
              <circle r="3.5" fill="#a855f7">
                <animateMotion dur="2.2s" repeatCount="indefinite" path="M 120 260 L 300 180" />
              </circle>
              <circle r="3.5" fill="#14b8a6">
                <animateMotion dur="1.5s" repeatCount="indefinite" path="M 300 180 L 500 130" />
              </circle>
            </>
          )}
        </svg>

        {/* Node Grid Layout */}
        <div className="relative z-10 w-full grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          {/* Left Column: Quantitative & Semantic Ingestion Agents */}
          <div className="space-y-3">
            {/* TMA-01 */}
            <div
              onClick={() => onSelectAgent('TMA-01')}
              className={`p-3 rounded border transition-all cursor-pointer ${
                activeAgent === 'TMA-01'
                  ? 'bg-blue-950/50 border-blue-400 ring-1 ring-blue-500/40'
                  : 'bg-[#11151C] border-slate-800 hover:border-blue-500/60 hover:bg-[#141923]'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded bg-blue-500/10 text-blue-400 flex items-center justify-center border border-blue-500/30">
                    <Activity className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">01. TMA-01</h4>
                    <p className="text-[10px] text-blue-400 font-mono">Transaction Monitor</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/30">
                  {tmaConfidence}%
                </span>
              </div>
              <p className="text-[10px] text-slate-400 line-clamp-2">
                Order flow, wash sales, quote layering, synthetic leverage & SWIFT screening
              </p>
            </div>

            {/* CSA-02 */}
            <div
              onClick={() => onSelectAgent('CSA-02')}
              className={`p-3 rounded border transition-all cursor-pointer ${
                activeAgent === 'CSA-02'
                  ? 'bg-purple-950/50 border-purple-400 ring-1 ring-purple-500/40'
                  : 'bg-[#11151C] border-slate-800 hover:border-purple-500/60 hover:bg-[#141923]'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded bg-purple-500/10 text-purple-400 flex items-center justify-center border border-purple-500/30">
                    <MessageSquareText className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">02. CSA-02</h4>
                    <p className="text-[10px] text-purple-400 font-mono">Comms Scanner</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/30">
                  {csaConfidence}%
                </span>
              </div>
              <p className="text-[10px] text-slate-400 line-clamp-2">
                NLP intent extraction, off-channel WhatsApp evasion, MNPI tipping & collusion
              </p>
            </div>
          </div>

          {/* Center Column: Blackboard Memory & Conflict Resolution Engine */}
          <div className="space-y-3">
            {/* RUTA-03 (Top Center) */}
            <div
              onClick={() => onSelectAgent('RUTA-03')}
              className={`p-3 rounded border transition-all cursor-pointer ${
                activeAgent === 'RUTA-03'
                  ? 'bg-amber-950/50 border-amber-400 ring-1 ring-amber-500/40'
                  : 'bg-[#11151C] border-slate-800 hover:border-amber-500/60 hover:bg-[#141923]'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded bg-amber-500/10 text-amber-400 flex items-center justify-center border border-amber-500/30">
                    <Scale className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">03. RUTA-03</h4>
                    <p className="text-[10px] text-amber-400 font-mono">Reg Update Tracker</p>
                  </div>
                </div>
                <span className="text-[9px] font-mono font-bold px-1 py-0.2 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30">
                  SEC / FCA
                </span>
              </div>
              <p className="text-[10px] text-slate-400 line-clamp-2">
                Statutory knowledge graph, rulebook delta indexing & legal precedence enforcement
              </p>
            </div>

            {/* Conflict Resolution & Shared Blackboard Node (Hub) */}
            <div
              onClick={() => onSelectAgent('CONFLICT-ENGINE')}
              className={`p-3 rounded border transition-all cursor-pointer ${
                activeAgent === 'CONFLICT-ENGINE'
                  ? 'bg-indigo-950/60 border-indigo-400 ring-1 ring-indigo-500/50 shadow-indigo-950'
                  : 'bg-[#11151C] border-indigo-500/30 hover:border-indigo-400'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded bg-indigo-600 text-white flex items-center justify-center shadow">
                    <GitMerge className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">CONFLICT RESOLUTION</h4>
                    <p className="text-[10px] text-indigo-300 font-mono">Bayesian Evidentiary Fusion</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[9px] text-slate-500 block uppercase font-mono">Risk</span>
                  <span className="text-xs font-mono font-bold text-red-400">{compositeRisk}/100</span>
                </div>
              </div>
              <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden mb-1.5">
                <div className="bg-gradient-to-r from-emerald-500 via-amber-500 to-red-500 h-full" style={{ width: `${compositeRisk}%` }}></div>
              </div>
              <p className="text-[10px] text-slate-400">
                Arbitrates quantitative vs qualitative evidence & triggers HITL escalation
              </p>
            </div>
          </div>

          {/* Right Column: RGAA-04 Report Generator & Human-in-the-Loop */}
          <div className="space-y-3">
            {/* RGAA-04 */}
            <div
              onClick={() => onSelectAgent('RGAA-04')}
              className={`p-3 rounded border transition-all cursor-pointer ${
                activeAgent === 'RGAA-04'
                  ? 'bg-teal-950/50 border-teal-400 ring-1 ring-teal-500/40'
                  : 'bg-[#11151C] border-slate-800 hover:border-teal-500/60 hover:bg-[#141923]'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded bg-teal-500/10 text-teal-400 flex items-center justify-center border border-teal-500/30">
                    <FileCheck className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">04. RGAA-04</h4>
                    <p className="text-[10px] text-teal-400 font-mono">Report & Audit Agent</p>
                  </div>
                </div>
                <span className="text-[9px] font-mono font-bold px-1 py-0.2 rounded bg-teal-500/10 text-teal-300 border border-teal-500/30">
                  SAR / MERKLE
                </span>
              </div>
              <p className="text-[10px] text-slate-400 line-clamp-2">
                Drafts FinCEN Form 111 SARs, FCA STORs & commits cryptographic audit blocks
              </p>
            </div>

            {/* Human-in-the-Loop (HITL-ESC) */}
            <div
              onClick={() => onSelectAgent('HITL-ESC')}
              className={`p-3 rounded border transition-all cursor-pointer ${
                activeAgent === 'HITL-ESC'
                  ? 'bg-red-950/50 border-red-400 ring-1 ring-red-500/40'
                  : 'bg-[#11151C] border-slate-800 hover:border-red-500/60 hover:bg-[#141923]'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded bg-red-500/10 text-red-400 flex items-center justify-center border border-red-500/30">
                    <UserCheck className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">HITL WORKFLOW</h4>
                    <p className="text-[10px] text-red-400 font-mono">Compliance Officer Review</p>
                  </div>
                </div>
                <span className="text-[9px] font-mono font-bold px-1 py-0.2 rounded bg-red-500/10 text-red-300 border border-red-500/30">
                  L2 / L3 ESC
                </span>
              </div>
              <p className="text-[10px] text-slate-400 line-clamp-2">
                Human-in-the-loop validation, desk freeze authorization & official regulatory referral
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
