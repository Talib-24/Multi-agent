import React from 'react';
import { AgentTraceStep, A2AMessage, AgentId } from '../types/compliance';
import { Activity, MessageSquareText, Scale, FileCheck, ChevronRight, Terminal, ArrowRight, CheckCircle, AlertTriangle } from 'lucide-react';

interface AgentReasoningFeedProps {
  traces: AgentTraceStep[];
  messages: A2AMessage[];
  selectedAgentFilter: AgentId | null;
  onFilterAgent: (agent: AgentId | null) => void;
}

export const AgentReasoningFeed: React.FC<AgentReasoningFeedProps> = ({
  traces,
  messages,
  selectedAgentFilter,
  onFilterAgent
}) => {
  const getAgentBadge = (id: AgentId) => {
    switch (id) {
      case 'TMA-01':
        return {
          name: 'Transaction Monitor (TMA-01)',
          color: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
          icon: Activity
        };
      case 'CSA-02':
        return {
          name: 'Comms Scanner (CSA-02)',
          color: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
          icon: MessageSquareText
        };
      case 'RUTA-03':
        return {
          name: 'Reg Update Tracker (RUTA-03)',
          color: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
          icon: Scale
        };
      case 'RGAA-04':
        return {
          name: 'Report Generator (RGAA-04)',
          color: 'bg-teal-500/10 text-teal-400 border-teal-500/30',
          icon: FileCheck
        };
      default:
        return {
          name: id,
          color: 'bg-slate-800 text-slate-300 border-slate-700',
          icon: Terminal
        };
    }
  };

  const filteredTraces = selectedAgentFilter
    ? traces.filter((t) => t.agentId === selectedAgentFilter)
    : traces;

  return (
    <div className="bg-[#11151C] border border-slate-800 rounded p-3 sm:p-4 shadow-md">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-3 pb-2.5 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-indigo-400" />
            <h3 className="text-xs sm:text-sm font-bold text-white tracking-wide uppercase">
              Multi-Agent Deliberation Stream & Scratchpads
            </h3>
          </div>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-0.5">
            Step-by-step observable reasoning &bull; Tool invocations &bull; A2A communication contracts
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-1 text-[11px] font-mono">
          <button
            onClick={() => onFilterAgent(null)}
            className={`px-2 py-0.5 rounded transition cursor-pointer ${
              selectedAgentFilter === null
                ? 'bg-indigo-600 text-white font-bold'
                : 'bg-[#0B0E14] text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            All ({traces.length})
          </button>
          {(['TMA-01', 'CSA-02', 'RUTA-03', 'RGAA-04'] as AgentId[]).map((agentId) => {
            const isSelected = selectedAgentFilter === agentId;
            return (
              <button
                key={agentId}
                onClick={() => onFilterAgent(agentId)}
                className={`px-2 py-0.5 rounded text-[10px] transition cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-600 text-white font-bold'
                    : 'bg-[#0B0E14] text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {agentId}
              </button>
            );
          })}
        </div>
      </div>

      {/* Step-by-Step Traces */}
      <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1 scrollbar-thin">
        {filteredTraces.map((trace, idx) => {
          const badge = getAgentBadge(trace.agentId);
          const Icon = badge.icon;
          return (
            <div
              key={idx}
              className="bg-[#0B0E14] rounded border border-slate-800 p-3 hover:border-slate-700 transition"
            >
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded bg-slate-800 text-slate-300 text-[9px] font-mono font-bold flex items-center justify-center border border-slate-700">
                    {trace.stepNumber || idx + 1}
                  </span>
                  <div className={`flex items-center gap-1.5 px-1.5 py-0.2 rounded border text-[10px] font-mono font-bold ${badge.color}`}>
                    <Icon className="w-3 h-3" />
                    <span>{badge.name}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-[10px] font-mono">
                  <span className="text-slate-500">{trace.timestamp}</span>
                  {trace.scratchpad?.confidence && (
                    <span className="px-1.5 py-0.2 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {Math.round(trace.scratchpad.confidence * 100)}% Conf
                    </span>
                  )}
                </div>
              </div>

              {/* Thought Trace */}
              <div className="mb-2 text-xs text-slate-200 bg-[#11151C] p-2.5 rounded border border-slate-800/80">
                <span className="text-indigo-400 font-mono font-bold text-[10px] mr-2 block sm:inline">[AGENT THOUGHT]</span>
                <span className="leading-relaxed">{trace.thought}</span>
              </div>

              {/* Action & Tool */}
              <div className="flex flex-wrap items-center gap-1.5 mb-1.5 text-[10px] font-mono">
                <span className="px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/20 font-medium">
                  ACTION: {trace.action}
                </span>
                <span className="px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20">
                  TOOL: {trace.toolInvoked}
                </span>
              </div>

              {/* Scratchpad Evidence Signals */}
              {trace.scratchpad?.signalsDetected && trace.scratchpad.signalsDetected.length > 0 && (
                <div className="mt-2 pt-1.5 border-t border-slate-800">
                  <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-wider block mb-1">
                    EVIDENTIARY SIGNALS DETECTED:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {trace.scratchpad.signalsDetected.map((sig, sIdx) => (
                      <span
                        key={sIdx}
                        className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-red-500/10 text-red-300 text-[10px] border border-red-500/20"
                      >
                        <AlertTriangle className="w-2.5 h-2.5 text-red-400" />
                        <span>{sig}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {/* Inter-Agent Messages (A2A) */}
        {messages.length > 0 && (
          <div className="mt-4 pt-3 border-t border-slate-800">
            <h4 className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
              <span>Inter-Agent (A2A) FIPA-ACL Message Payloads</span>
            </h4>
            <div className="space-y-1.5">
              {messages.map((msg, mIdx) => (
                <div
                  key={mIdx}
                  className="bg-[#0B0E14] rounded p-2.5 border border-slate-800 text-[11px] flex flex-col sm:flex-row sm:items-center justify-between gap-1.5"
                >
                  <div className="flex items-center gap-1.5 font-mono">
                    <span className="px-1 py-0.2 rounded bg-slate-800 text-slate-300 font-bold text-[9px]">
                      {msg.performative}
                    </span>
                    <span className="text-blue-400 font-semibold">{msg.sender}</span>
                    <ArrowRight className="w-2.5 h-2.5 text-slate-600" />
                    <span className="text-indigo-400 font-semibold">{msg.receiver}</span>
                  </div>
                  <div className="text-slate-300 flex-1 sm:px-3 text-xs">
                    <span>{msg.payload.thesis}</span>
                  </div>
                  <div className="flex items-center gap-2 font-mono">
                    <span className="px-1.5 py-0.2 rounded bg-red-500/10 text-red-400 font-bold text-[9px] border border-red-500/20">
                      Risk: {msg.payload.riskScore}/100
                    </span>
                    <span className="text-slate-600 text-[9px]">{msg.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
