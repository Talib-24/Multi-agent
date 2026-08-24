import React, { useState } from 'react';
import { ComplianceScenario, AgentId, HitlDecision } from '../types/compliance';
import { ALL_COMPLIANCE_SCENARIOS } from '../data/scenarios';
import { AgentTopologyGraph } from '../components/AgentTopologyGraph';
import { AgentReasoningFeed } from '../components/AgentReasoningFeed';
import { ConflictResolutionPanel } from '../components/ConflictResolutionPanel';
import { HitlActionModal } from '../components/HitlActionModal';
import { SarExportModal } from '../components/SarExportModal';
import { Play, Sparkles, RefreshCw, AlertTriangle, FileText, CheckCircle2, ShieldAlert, Activity, Filter } from 'lucide-react';

export const SimulationView: React.FC = () => {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>('scen-01');
  const [selectedScenario, setSelectedScenario] = useState<ComplianceScenario>(ALL_COMPLIANCE_SCENARIOS[0]);
  const [activeAgentFilter, setActiveAgentFilter] = useState<AgentId | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [isHitlModalOpen, setIsHitlModalOpen] = useState(false);
  const [isSarModalOpen, setIsSarModalOpen] = useState(false);
  const [hitlHistory, setHitlHistory] = useState<Record<string, HitlDecision>>({});
  const [regulatorFilter, setRegulatorFilter] = useState<string>('ALL');

  const handleSelectScenario = (id: string) => {
    const found = ALL_COMPLIANCE_SCENARIOS.find((s) => s.id === id);
    if (found) {
      setSelectedScenarioId(id);
      setSelectedScenario(found);
    }
  };

  const handleRunLiveMultiAgentSimulation = async () => {
    setIsSimulating(true);
    try {
      const res = await fetch('/api/gemini/analyze-scenario', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scenarioId: selectedScenario.id,
          scenarioTitle: selectedScenario.title,
          tradingLogs: selectedScenario.tradingLogs,
          communicationLogs: selectedScenario.communicationLogs,
          applicableRules: selectedScenario.applicableRules
        })
      });

      if (res.ok) {
        const data = await res.json();
        // Update scenario with fresh Gemini AI generated outputs if successful
        setSelectedScenario((prev) => ({
          ...prev,
          defaultAgentTraces: data.agentTraces || prev.defaultAgentTraces,
          defaultA2AMessages: data.a2aMessages || prev.defaultA2AMessages,
          defaultConflictResolution: data.conflictResolution || prev.defaultConflictResolution,
          sarDossier: data.sarDossier || prev.sarDossier
        }));
      }
    } catch (err) {
      console.warn('Simulation used baseline data:', err);
    } finally {
      setIsSimulating(false);
    }
  };

  const handleHitlDecision = (decision: HitlDecision) => {
    setHitlHistory((prev) => ({
      ...prev,
      [decision.scenarioId]: decision
    }));
  };

  const filteredScenarios = ALL_COMPLIANCE_SCENARIOS.filter((s) => {
    if (regulatorFilter === 'ALL') return true;
    return s.primaryRegulator === regulatorFilter || s.secondaryRegulators?.includes(regulatorFilter as any);
  });

  const activeHitl = hitlHistory[selectedScenario.id];

  return (
    <div className="space-y-4">
      {/* Top Banner & Scenario Selector */}
      <div className="bg-[#11151C] border border-slate-800 rounded p-3 sm:p-4 shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-3 pb-3 border-b border-slate-800/80">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-400 font-mono font-bold text-[10px] border border-indigo-500/30">
                SURVEILLANCE GRID
              </span>
              <h2 className="text-sm sm:text-base font-bold text-white uppercase tracking-tight">
                Live 4-Agent Surveillance & Execution Engine
              </h2>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Select any of the 20 benchmark compliance scenarios or trigger real-time AI deliberation with Gemini 3.7 Flash
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleRunLiveMultiAgentSimulation}
              disabled={isSimulating}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-950 transition cursor-pointer disabled:opacity-50"
            >
              {isSimulating ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isSimulating ? 'Deliberating...' : 'Run Live AI Simulation'}</span>
            </button>

            <button
              onClick={() => setIsHitlModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs border border-slate-700 transition cursor-pointer"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
              <span>HITL Sign-off</span>
            </button>

            <button
              onClick={() => setIsSarModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-purple-900/60 hover:bg-purple-800 text-white font-medium text-xs border border-purple-500/40 transition cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>SAR Dossier</span>
            </button>
          </div>
        </div>

        {/* Regulator Filter Bar */}
        <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
          <span className="text-[11px] font-mono text-slate-500 uppercase flex items-center gap-1">
            <Filter className="w-3 h-3 text-slate-500" />
            <span>Jurisdiction:</span>
          </span>
          {['ALL', 'SEC', 'FCA', 'FINRA', 'OFAC', 'CFTC', 'FinCEN'].map((reg) => (
            <button
              key={reg}
              onClick={() => setRegulatorFilter(reg)}
              className={`text-[10px] font-mono px-2 py-0.5 rounded transition cursor-pointer ${
                regulatorFilter === reg
                  ? 'bg-indigo-600 text-white font-bold'
                  : 'bg-[#0B0E14] text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {reg}
            </button>
          ))}
        </div>

        {/* Horizontal Scroll Scenario Chips */}
        <div className="flex gap-2 overflow-x-auto pb-1.5 scrollbar-thin">
          {filteredScenarios.map((scen) => {
            const isSelected = scen.id === selectedScenarioId;
            return (
              <button
                key={scen.id}
                onClick={() => handleSelectScenario(scen.id)}
                className={`flex-shrink-0 text-left p-2 rounded border transition-all cursor-pointer w-60 ${
                  isSelected
                    ? 'bg-indigo-950/40 border-indigo-500 ring-1 ring-indigo-500/40'
                    : 'bg-[#0B0E14] border-slate-800 hover:border-slate-700 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[9px] font-mono font-bold px-1 py-0.2 rounded bg-slate-900 border border-slate-800 text-indigo-400">
                    #{scen.scenarioNumber} &bull; {scen.primaryRegulator}
                  </span>
                  <span className={`text-[9px] font-mono font-bold ${
                    scen.severity === 'CRITICAL' ? 'text-red-400' : 'text-amber-400'
                  }`}>
                    {scen.severity}
                  </span>
                </div>
                <h4 className="text-xs font-semibold text-white line-clamp-1">{scen.title}</h4>
                <p className="text-[10px] text-slate-500 line-clamp-1 mt-0.5">{scen.historicalCaseName}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Scenario Overview Card */}
      <div className="bg-[#11151C] border border-slate-800 rounded p-3 sm:p-4 shadow-md">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 mb-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/30">
                SCENARIO #{selectedScenario.scenarioNumber}
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                Domain: {selectedScenario.domain}
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/30">
                Enforcement Year: {selectedScenario.enforcementYear}
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
              {selectedScenario.title}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              <span className="text-slate-500">Historical Precedent:</span>{' '}
              <span className="text-indigo-400 font-semibold">{selectedScenario.historicalCaseName}</span> &bull;{' '}
              <span className="text-red-400 font-semibold">Total Fines: {selectedScenario.totalFinesImposed}</span>
            </p>
          </div>

          {/* HITL Sign-off Indicator if recorded */}
          {activeHitl && (
            <div className="p-2.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-xs">
              <div className="flex items-center gap-1.5 text-emerald-400 font-bold mb-0.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Adjudicated by Officer</span>
              </div>
              <p className="text-slate-300 text-[10px] font-mono">{activeHitl.officerName} &bull; {activeHitl.decision}</p>
            </div>
          )}
        </div>

        {/* Executive Summary & Failure Mechanism */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="bg-[#0B0E14] p-3 rounded border border-slate-800">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
              Executive Violation Summary
            </h4>
            <p className="text-slate-300 leading-relaxed text-[11px] sm:text-xs">{selectedScenario.executiveSummary}</p>
          </div>
          <div className="bg-[#0B0E14] p-3 rounded border border-slate-800">
            <h4 className="text-[10px] font-bold text-red-400 uppercase tracking-wider mb-1">
              Why Legacy Systems Failed vs. Multi-Agent Solution
            </h4>
            <p className="text-slate-300 leading-relaxed mb-1.5 text-[11px]">
              <span className="text-slate-500 font-medium">Legacy Flaw:</span> {selectedScenario.failureMechanism}
            </p>
            <p className="text-emerald-400 leading-relaxed text-[11px]">
              <span className="text-emerald-500 font-medium">Multi-Agent Defense:</span> {selectedScenario.howMultiAgentPrevents}
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Agent Topology Graph */}
      <AgentTopologyGraph
        activeAgent={activeAgentFilter}
        onSelectAgent={(agent) => setActiveAgentFilter(agent === activeAgentFilter ? null : agent)}
        tmaConfidence={selectedScenario.defaultConflictResolution?.tmaRiskScore || 96}
        csaConfidence={selectedScenario.defaultConflictResolution?.csaRiskScore || 92}
        compositeRisk={selectedScenario.defaultConflictResolution?.compositeRiskScore || 95}
        isSimulating={isSimulating}
      />

      {/* Conflict Resolution & Bayesian Evidentiary Fusion Panel */}
      <ConflictResolutionPanel
        resolution={selectedScenario.defaultConflictResolution}
        onOpenHitlModal={() => setIsHitlModalOpen(true)}
      />

      {/* Step-by-Step Observable Deliberation Feed */}
      <AgentReasoningFeed
        traces={selectedScenario.defaultAgentTraces}
        messages={selectedScenario.defaultA2AMessages}
        selectedAgentFilter={activeAgentFilter}
        onFilterAgent={setActiveAgentFilter}
      />

      {/* HITL Action Modal */}
      <HitlActionModal
        scenario={selectedScenario}
        isOpen={isHitlModalOpen}
        onClose={() => setIsHitlModalOpen(false)}
        onSubmitDecision={handleHitlDecision}
      />

      {/* SAR Export Modal */}
      <SarExportModal
        scenario={selectedScenario}
        isOpen={isSarModalOpen}
        onClose={() => setIsSarModalOpen(false)}
      />
    </div>
  );
};
