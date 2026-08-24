import React, { useState } from 'react';
import { ComplianceScenario, HitlDecision } from '../types/compliance';
import { X, ShieldCheck, AlertOctagon, CheckCircle2, FileSignature, Lock, ArrowRight } from 'lucide-react';

interface HitlActionModalProps {
  scenario: ComplianceScenario;
  isOpen: boolean;
  onClose: () => void;
  onSubmitDecision: (decision: HitlDecision) => void;
}

export const HitlActionModal: React.FC<HitlActionModalProps> = ({
  scenario,
  isOpen,
  onClose,
  onSubmitDecision
}) => {
  const [officerName, setOfficerName] = useState('Sarah Jenkins, Senior Compliance Director');
  const [officerRole, setOfficerRole] = useState<'TIER1_ANALYST' | 'SENIOR_COMPLIANCE_OFFICER' | 'CHIEF_COMPLIANCE_OFFICER'>('SENIOR_COMPLIANCE_OFFICER');
  const [decision, setDecision] = useState<'CONFIRM_SAR' | 'OVERRIDE_BENIGN' | 'REQUEST_ADDITIONAL_TRACE' | 'REFER_LEGAL'>('CONFIRM_SAR');
  const [justification, setJustification] = useState('Reviewed multi-agent evidence artifacts. Confirmed intentional regulatory breach with high statutory exposure.');
  const [freezeDesk, setFreezeDesk] = useState(true);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const hitlRecord: HitlDecision = {
      decisionId: `HITL-${Date.now()}`,
      scenarioId: scenario.id,
      officerName,
      officerRole,
      decision,
      justification,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      sarSubmissionApproved: decision === 'CONFIRM_SAR' || decision === 'REFER_LEGAL',
      freezeDeskActionRequested: freezeDesk,
      tamperProofSignature: `SIG-SHA256-${Math.random().toString(36).substring(2, 12).toUpperCase()}`
    };
    onSubmitDecision(hitlRecord);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-[#11151C] border border-slate-800 rounded max-w-2xl w-full p-4 sm:p-5 text-white shadow-2xl relative my-6">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3.5 right-3.5 text-slate-400 hover:text-white p-1 rounded hover:bg-slate-800 transition cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-slate-800">
          <div className="w-8 h-8 rounded bg-red-500/10 text-red-400 flex items-center justify-center border border-red-500/30">
            <FileSignature className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-bold text-white uppercase tracking-tight">
              Human-in-the-Loop (HITL) Compliance Adjudication
            </h3>
            <p className="text-[10px] text-slate-500 font-mono">
              Scenario #{scenario.scenarioNumber}: {scenario.title}
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3 text-xs">
          {/* Officer Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-400 text-[10px] font-mono font-semibold mb-1">
                Adjudicating Compliance Officer
              </label>
              <input
                type="text"
                value={officerName}
                onChange={(e) => setOfficerName(e.target.value)}
                required
                className="w-full bg-[#0B0E14] border border-slate-800 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
              />
            </div>
            <div>
              <label className="block text-slate-400 text-[10px] font-mono font-semibold mb-1">
                Supervisory Authority Level
              </label>
              <select
                value={officerRole}
                onChange={(e) => setOfficerRole(e.target.value as any)}
                className="w-full bg-[#0B0E14] border border-slate-800 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
              >
                <option value="TIER1_ANALYST">Tier-1 Surveillance Analyst</option>
                <option value="SENIOR_COMPLIANCE_OFFICER">Senior Surveillance Officer (L2)</option>
                <option value="CHIEF_COMPLIANCE_OFFICER">Chief Compliance Officer / GC (L3)</option>
              </select>
            </div>
          </div>

          {/* Adjudication Decision */}
          <div>
            <label className="block text-slate-400 text-[10px] font-mono font-semibold mb-1.5">
              Formal Regulatory Decision
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <label
                className={`flex items-start gap-2 p-2.5 rounded border cursor-pointer transition ${
                  decision === 'CONFIRM_SAR'
                    ? 'bg-red-950/40 border-red-500 text-white'
                    : 'bg-[#0B0E14] border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <input
                  type="radio"
                  name="hitl_decision"
                  value="CONFIRM_SAR"
                  checked={decision === 'CONFIRM_SAR'}
                  onChange={() => setDecision('CONFIRM_SAR')}
                  className="mt-0.5"
                />
                <div>
                  <span className="font-bold block text-red-300 text-xs">Authorize FinCEN SAR Filing</span>
                  <span className="text-[10px] text-slate-400">
                    Mandatory 30-day statutory suspicious activity filing
                  </span>
                </div>
              </label>

              <label
                className={`flex items-start gap-2 p-2.5 rounded border cursor-pointer transition ${
                  decision === 'REFER_LEGAL'
                    ? 'bg-amber-950/40 border-amber-500 text-white'
                    : 'bg-[#0B0E14] border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <input
                  type="radio"
                  name="hitl_decision"
                  value="REFER_LEGAL"
                  checked={decision === 'REFER_LEGAL'}
                  onChange={() => setDecision('REFER_LEGAL')}
                  className="mt-0.5"
                />
                <div>
                  <span className="font-bold block text-amber-300 text-xs">Escalate to Legal & CCO</span>
                  <span className="text-[10px] text-slate-400">
                    Immediate external counsel & regulatory liaison
                  </span>
                </div>
              </label>

              <label
                className={`flex items-start gap-2 p-2.5 rounded border cursor-pointer transition ${
                  decision === 'REQUEST_ADDITIONAL_TRACE'
                    ? 'bg-blue-950/40 border-blue-500 text-white'
                    : 'bg-[#0B0E14] border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <input
                  type="radio"
                  name="hitl_decision"
                  value="REQUEST_ADDITIONAL_TRACE"
                  checked={decision === 'REQUEST_ADDITIONAL_TRACE'}
                  onChange={() => setDecision('REQUEST_ADDITIONAL_TRACE')}
                  className="mt-0.5"
                />
                <div>
                  <span className="font-bold block text-blue-300 text-xs">Request Extended Forensic Trace</span>
                  <span className="text-[10px] text-slate-400">
                    Command TMA & CSA to pull 90-day historic logs
                  </span>
                </div>
              </label>

              <label
                className={`flex items-start gap-2 p-2.5 rounded border cursor-pointer transition ${
                  decision === 'OVERRIDE_BENIGN'
                    ? 'bg-emerald-950/40 border-emerald-500 text-white'
                    : 'bg-[#0B0E14] border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <input
                  type="radio"
                  name="hitl_decision"
                  value="OVERRIDE_BENIGN"
                  checked={decision === 'OVERRIDE_BENIGN'}
                  onChange={() => setDecision('OVERRIDE_BENIGN')}
                  className="mt-0.5"
                />
                <div>
                  <span className="font-bold block text-emerald-300 text-xs">Override as False Positive</span>
                  <span className="text-[10px] text-slate-400">
                    Record compliance sign-off & benign rationale
                  </span>
                </div>
              </label>
            </div>
          </div>

          {/* Justification Textarea */}
          <div>
            <label className="block text-slate-400 text-[10px] font-mono font-semibold mb-1">
              Supervisory Rationale & Audit Justification (Immutable Log)
            </label>
            <textarea
              rows={3}
              value={justification}
              onChange={(e) => setJustification(e.target.value)}
              required
              className="w-full bg-[#0B0E14] border border-slate-800 rounded p-2.5 text-white focus:outline-none focus:border-cyan-500 text-xs font-mono"
              placeholder="Enter statutory basis and rationale for supervisory sign-off..."
            />
          </div>

          {/* Emergency Desk Freeze Checkbox */}
          <div className="flex items-center gap-2 p-2.5 rounded bg-[#0B0E14] border border-slate-800">
            <input
              type="checkbox"
              id="freeze_desk"
              checked={freezeDesk}
              onChange={(e) => setFreezeDesk(e.target.checked)}
              className="w-3.5 h-3.5 text-red-500 rounded focus:ring-red-500 cursor-pointer"
            />
            <label htmlFor="freeze_desk" className="text-[11px] text-slate-300 cursor-pointer font-medium">
              Execute emergency desk trading freeze / revoke trader order-entry tokens immediately
            </label>
          </div>

          {/* Modal Actions */}
          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Commit Audit Sign-off</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
