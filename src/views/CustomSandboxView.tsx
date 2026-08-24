import React, { useState } from 'react';
import { TerminalSquare, Play, RefreshCw, Sparkles, BrainCircuit, AlertTriangle, ShieldCheck, FileText, CheckCircle2 } from 'lucide-react';
import { AgentReasoningFeed } from '../components/AgentReasoningFeed';
import { ConflictResolutionPanel } from '../components/ConflictResolutionPanel';
import { AgentTraceStep, A2AMessage, ConflictResolutionResult, SarDossier } from '../types/compliance';

export const CustomSandboxView: React.FC = () => {
  const [investigationTitle, setInvestigationTitle] = useState('Suspicious Pre-Earnings Options Surge & Signal Chat');
  const [customTradeLogs, setCustomTradeLogs] = useState(
`2024-03-14 15:45:00 | BUY | 12,000 Out-of-the-Money Call Options | TICKER: ACME | Price: $1.20 | Desk: Proprietary Derivatives
2024-03-14 15:58:30 | BUY | 8,500 Out-of-the-Money Call Options | TICKER: ACME | Price: $1.45 | Desk: Proprietary Derivatives
2024-03-15 08:30:00 | ACME Corp announces unexpected takeover offer at 80% premium`
  );
  const [customCommsLogs, setCustomCommsLogs] = useState(
`2024-03-14 15:30:00 | Signal App (Personal Cell) | MD_Equities to Prop_Trader: "Board just cleared the ACME bid. Get in now on the $45 calls before market close. Delete this immediately."`
  );

  const [isLoading, setIsLoading] = useState(false);
  const [traces, setTraces] = useState<AgentTraceStep[]>([]);
  const [messages, setMessages] = useState<A2AMessage[]>([]);
  const [conflictRes, setConflictRes] = useState<ConflictResolutionResult | null>(null);
  const [sarDossier, setSarDossier] = useState<SarDossier | null>(null);
  const [analyzed, setAnalyzed] = useState(false);

  const handleRunInvestigation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTradeLogs.trim() && !customCommsLogs.trim()) return;

    setIsLoading(true);
    setAnalyzed(false);

    try {
      const res = await fetch('/api/gemini/investigate-custom', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: investigationTitle,
          tradingLogsText: customTradeLogs,
          communicationLogsText: customCommsLogs
        })
      });

      if (!res.ok) {
        throw new Error('Server returned error during AI investigation');
      }

      const data = await res.json();
      setTraces(data.agentTraces || []);
      setMessages(data.a2aMessages || []);
      setConflictRes(data.conflictResolution || null);
      setSarDossier(data.sarDossier || null);
      setAnalyzed(true);
    } catch (err: any) {
      alert(`Investigation failed: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-[#11151C] border border-slate-800 rounded p-3 sm:p-4 shadow-md">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded bg-indigo-500/10 text-indigo-400 flex items-center justify-center border border-indigo-500/30">
            <TerminalSquare className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xs sm:text-sm font-bold text-white tracking-tight uppercase">
                Live AI Custom Surveillance Sandbox
              </h2>
              <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/30">
                Gemini 3.7 Flash
              </span>
            </div>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-0.5">
              Input custom trade executions and chat transcripts to trigger live 4-agent deliberation in real-time
            </p>
          </div>
        </div>
      </div>

      {/* Input Form */}
      <form onSubmit={handleRunInvestigation} className="bg-[#11151C] border border-slate-800 rounded p-4 shadow-md space-y-3">
        <div>
          <label className="block text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider mb-1">
            Investigation / Incident Title
          </label>
          <input
            type="text"
            value={investigationTitle}
            onChange={(e) => setInvestigationTitle(e.target.value)}
            className="w-full bg-[#0B0E14] border border-slate-800 rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-[10px] font-bold font-mono text-emerald-400 uppercase tracking-wider mb-1">
              Order Flow / Execution Logs (FIX 5.0 / OTC / Wire Data)
            </label>
            <textarea
              rows={5}
              value={customTradeLogs}
              onChange={(e) => setCustomTradeLogs(e.target.value)}
              className="w-full bg-[#0B0E14] border border-slate-800 rounded p-2.5 text-[11px] font-mono text-emerald-300 focus:outline-none focus:border-emerald-500"
              placeholder="Paste trade logs here..."
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold font-mono text-sky-400 uppercase tracking-wider mb-1">
              Communications / Transcripts (Bloomberg / WhatsApp / Email)
            </label>
            <textarea
              rows={5}
              value={customCommsLogs}
              onChange={(e) => setCustomCommsLogs(e.target.value)}
              className="w-full bg-[#0B0E14] border border-slate-800 rounded p-2.5 text-[11px] font-mono text-sky-300 focus:outline-none focus:border-sky-500"
              placeholder="Paste chat transcripts here..."
            />
          </div>
        </div>

        <div className="flex justify-end pt-1">
          <button
            type="submit"
            disabled={isLoading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition cursor-pointer disabled:opacity-50"
          >
            {isLoading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
            <span>{isLoading ? 'Agents Analyzing...' : 'Trigger Multi-Agent Investigation'}</span>
          </button>
        </div>
      </form>

      {/* Investigation Results */}
      {analyzed && (
        <div className="space-y-4">
          {/* Conflict & Bayesian result */}
          {conflictRes && <ConflictResolutionPanel resolution={conflictRes} />}

          {/* Reasoning Feed */}
          {traces.length > 0 && (
            <AgentReasoningFeed
              traces={traces}
              messages={messages}
              selectedAgentFilter={null}
              onFilterAgent={() => {}}
            />
          )}

          {/* Generated SAR Dossier */}
          {sarDossier && (
            <div className="bg-[#11151C] border border-slate-800 rounded p-4 shadow-md space-y-3">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
                <FileText className="w-4 h-4 text-violet-400" />
                <h3 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">
                  Generated Suspicious Activity Report (SAR) Narrative
                </h3>
              </div>

              <div className="bg-[#0B0E14] p-3 rounded border border-slate-800 space-y-2 text-xs">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="font-bold text-red-400">{sarDossier.suspiciousActivityType}</span>
                  <span className="text-slate-400">Exposure: {sarDossier.quantifiedExposure}</span>
                </div>
                <p className="text-slate-200 leading-relaxed bg-[#11151C] p-2.5 rounded border border-slate-800 font-mono text-[11px]">
                  {sarDossier.summaryNarrative}
                </p>
                <div className="pt-1 text-[10px] font-mono text-cyan-400">
                  Merkle Hash: {sarDossier.immutableSha256}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
