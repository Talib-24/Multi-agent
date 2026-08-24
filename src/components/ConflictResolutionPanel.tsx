import React from 'react';
import { ConflictResolutionResult } from '../types/compliance';
import { GitMerge, ShieldAlert, CheckCircle2, AlertOctagon, Scale, HelpCircle } from 'lucide-react';

interface ConflictResolutionPanelProps {
  resolution?: ConflictResolutionResult;
  onOpenHitlModal?: () => void;
}

export const ConflictResolutionPanel: React.FC<ConflictResolutionPanelProps> = ({
  resolution,
  onOpenHitlModal
}) => {
  if (!resolution) {
    return (
      <div className="bg-[#11151C] border border-slate-800 rounded p-4 text-center text-slate-500 text-xs">
        <GitMerge className="w-6 h-6 text-slate-600 mx-auto mb-1.5" />
        <p>No conflict arbitration required for this execution block.</p>
      </div>
    );
  }

  const getEscalationBadge = (level?: string) => {
    switch (level) {
      case 'L3_CCO_LEGAL':
        return {
          label: 'L3: Chief Compliance Officer & General Counsel',
          color: 'bg-red-500/10 text-red-400 border-red-500/30'
        };
      case 'L2_COMPLIANCE_OFFICER':
        return {
          label: 'L2: Senior Surveillance Officer',
          color: 'bg-amber-500/10 text-amber-400 border-amber-500/30'
        };
      case 'L1_ANALYST':
        return {
          label: 'L1: Tier-1 Surveillance Analyst',
          color: 'bg-blue-500/10 text-blue-400 border-blue-500/30'
        };
      default:
        return {
          label: 'Automated Resolution',
          color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
        };
    }
  };

  const escalationInfo = getEscalationBadge(resolution.escalationLevel);

  return (
    <div className="bg-[#11151C] border border-slate-800 rounded p-3 sm:p-4 shadow-md">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-3 pb-2.5 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <GitMerge className="w-4 h-4 text-indigo-400" />
            <h3 className="text-xs sm:text-sm font-bold text-white tracking-wide uppercase">
              Bayesian Evidentiary Fusion & Statutory Precedence
            </h3>
          </div>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-0.5">
            Multi-agent arbitration engine with mathematical confidence fusion & legal precedence hierarchy
          </p>
        </div>

        {/* Escalation Level Badge */}
        <div className={`px-2 py-0.5 rounded border text-[10px] font-mono font-bold ${escalationInfo.color} flex items-center gap-1`}>
          <ShieldAlert className="w-3 h-3" />
          <span>{escalationInfo.label}</span>
        </div>
      </div>

      {/* Grid of Scores & Arbitration */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5 mb-3">
        {/* TMA Score */}
        <div className="bg-[#0B0E14] p-2.5 rounded border border-slate-800">
          <span className="text-[9px] font-bold font-mono text-blue-400 uppercase tracking-wider block mb-0.5">
            TMA-01 Quantitative
          </span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-xl font-bold font-mono text-white">{resolution.tmaRiskScore}</span>
            <span className="text-[10px] font-mono text-slate-500">/ 100</span>
          </div>
          <p className="text-[9px] text-slate-500 mt-0.5">Order-to-trade, slippage & swap leverage</p>
        </div>

        {/* CSA Score */}
        <div className="bg-[#0B0E14] p-2.5 rounded border border-slate-800">
          <span className="text-[9px] font-bold font-mono text-purple-400 uppercase tracking-wider block mb-0.5">
            CSA-02 Qualitative NLP
          </span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-xl font-bold font-mono text-white">{resolution.csaRiskScore}</span>
            <span className="text-[10px] font-mono text-slate-500">/ 100</span>
          </div>
          <p className="text-[9px] text-slate-500 mt-0.5">Off-channel intent & promissory fraud</p>
        </div>

        {/* RUTA Multiplier */}
        <div className="bg-[#0B0E14] p-2.5 rounded border border-slate-800">
          <span className="text-[9px] font-bold font-mono text-amber-400 uppercase tracking-wider block mb-0.5">
            RUTA-03 Precedence
          </span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-xl font-bold font-mono text-white">{resolution.rutaRiskMultiplier}x</span>
            <span className="text-[9px] font-mono text-amber-400 font-semibold">Strict Liability</span>
          </div>
          <p className="text-[9px] text-slate-500 mt-0.5">Statutory override weight</p>
        </div>

        {/* Composite Result */}
        <div className="bg-[#0B0E14] p-2.5 rounded border border-red-500/30">
          <span className="text-[9px] font-bold font-mono text-red-400 uppercase tracking-wider block mb-0.5">
            Bayesian Composite
          </span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-xl font-bold font-mono text-red-400">{resolution.compositeRiskScore}</span>
            <span className="text-[10px] font-mono text-slate-500">/ 100</span>
          </div>
          <p className="text-[9px] font-mono text-slate-500 mt-0.5">
            CI: [{resolution.confidenceInterval[0]}%, {resolution.confidenceInterval[1]}%]
          </p>
        </div>
      </div>

      {/* Rationale & Resolution Method */}
      <div className="bg-[#0B0E14] rounded p-3 border border-slate-800 mb-2.5">
        <div className="flex items-center gap-1.5 mb-1">
          <Scale className="w-3.5 h-3.5 text-indigo-400" />
          <h4 className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider">
            Arbitration Method: {resolution.resolutionMethod.replace(/_/g, ' ')}
          </h4>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          {resolution.disputeRationale}
        </p>
      </div>

      {/* HITL Escalation Action Button */}
      {resolution.requiresHitlEscalation && onOpenHitlModal && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-2.5 rounded bg-red-500/10 border border-red-500/30">
          <div className="flex items-center gap-2">
            <AlertOctagon className="w-4 h-4 text-red-400 flex-shrink-0" />
            <div>
              <h5 className="text-xs font-bold text-white uppercase font-mono">HITL Escalation Required</h5>
              <p className="text-[10px] text-slate-300">
                Compliance officer sign-off is mandated before filing FinCEN SAR or initiating desk trading freeze.
              </p>
            </div>
          </div>
          <button
            onClick={onOpenHitlModal}
            className="px-3 py-1.5 rounded bg-red-600 hover:bg-red-500 text-white font-bold text-xs transition cursor-pointer whitespace-nowrap"
          >
            Review & Escalate Case
          </button>
        </div>
      )}
    </div>
  );
};
