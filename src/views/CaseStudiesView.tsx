import React, { useState } from 'react';
import { ALL_COMPLIANCE_SCENARIOS } from '../data/scenarios';
import { FileText, Search, Filter, ShieldAlert, ArrowUpRight, Scale, DollarSign, Calendar } from 'lucide-react';
import { ComplianceScenario } from '../types/compliance';

export const CaseStudiesView: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegulator, setSelectedRegulator] = useState('ALL');
  const [selectedDomain, setSelectedDomain] = useState('ALL');
  const [activeScenario, setActiveScenario] = useState<ComplianceScenario>(ALL_COMPLIANCE_SCENARIOS[0]);

  const filteredScenarios = ALL_COMPLIANCE_SCENARIOS.filter((scen) => {
    const matchesSearch =
      scen.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scen.historicalCaseName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scen.executiveSummary.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesReg =
      selectedRegulator === 'ALL' ||
      scen.primaryRegulator === selectedRegulator ||
      scen.secondaryRegulators?.includes(selectedRegulator as any);

    const matchesDomain = selectedDomain === 'ALL' || scen.domain === selectedDomain;

    return matchesSearch && matchesReg && matchesDomain;
  });

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-[#11151C] border border-slate-800 rounded p-3 sm:p-4 shadow-md">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded bg-purple-500/10 text-purple-400 flex items-center justify-center border border-purple-500/30">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-400 border border-purple-500/30 uppercase">
                PART C
              </span>
              <h2 className="text-xs sm:text-sm font-bold text-white tracking-tight uppercase">
                20 Real-World Case Studies & Regulatory Enforcement Library
              </h2>
            </div>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-0.5">
              Benchmark cases drawn from historic SEC, FCA, FINRA, and OFAC enforcement actions & penalty consent decrees
            </p>
          </div>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-[#11151C] border border-slate-800 rounded p-3 shadow-md flex flex-col md:flex-row gap-3 justify-between items-center">
        <div className="relative w-full md:w-80">
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search 20 enforcement precedents..."
            className="w-full bg-[#0B0E14] border border-slate-800 rounded pl-8 pr-3 py-1.5 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 font-mono"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto text-xs font-mono">
          {/* Regulator filter */}
          <select
            value={selectedRegulator}
            onChange={(e) => setSelectedRegulator(e.target.value)}
            className="bg-[#0B0E14] border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-indigo-500"
          >
            <option value="ALL">All Regulators (SEC, FCA, FINRA, OFAC)</option>
            <option value="SEC">SEC (Securities & Exchange Commission)</option>
            <option value="FCA">FCA (UK Financial Conduct Authority)</option>
            <option value="FINRA">FINRA (Financial Industry Regulatory Authority)</option>
            <option value="OFAC">OFAC (US Treasury Sanctions)</option>
            <option value="CFTC">CFTC (Commodity Futures)</option>
            <option value="FinCEN">FinCEN (AML / BSA)</option>
          </select>

          {/* Domain filter */}
          <select
            value={selectedDomain}
            onChange={(e) => setSelectedDomain(e.target.value)}
            className="bg-[#0B0E14] border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-indigo-500"
          >
            <option value="ALL">All Operational Domains</option>
            <option value="Trading Operations">Trading Operations</option>
            <option value="Customer Communications">Customer Communications</option>
            <option value="Anti-Money Laundering (AML)">Anti-Money Laundering (AML)</option>
            <option value="Lending Activities">Lending Activities</option>
            <option value="Market Conduct">Market Conduct</option>
          </select>
        </div>
      </div>

      {/* Grid: Case List on Left, Detailed Dossier on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Cases List */}
        <div className="space-y-2 max-h-[700px] overflow-y-auto pr-1 scrollbar-thin">
          {filteredScenarios.map((scen) => {
            const isSelected = scen.id === activeScenario.id;
            return (
              <div
                key={scen.id}
                onClick={() => setActiveScenario(scen)}
                className={`p-3 rounded border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-purple-950/40 border-purple-400 ring-1 ring-purple-500/40 text-white'
                    : 'bg-[#11151C] border-slate-800 hover:border-slate-700 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] mb-1">
                  <span className="font-mono font-bold px-1.5 py-0.2 rounded bg-purple-500/10 text-purple-300 border border-purple-500/30">
                    #{scen.scenarioNumber} &bull; {scen.primaryRegulator}
                  </span>
                  <span className={`font-mono font-bold text-[10px] ${scen.severity === 'CRITICAL' ? 'text-red-400' : 'text-amber-400'}`}>
                    {scen.severity}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-white mb-1 line-clamp-1">{scen.title}</h4>
                <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">{scen.executiveSummary}</p>
                <div className="mt-2 pt-1.5 border-t border-slate-800 text-[10px] font-mono text-purple-400 flex items-center justify-between">
                  <span>Enforcement: {scen.enforcementYear}</span>
                  <span className="truncate max-w-[130px]">{scen.totalFinesImposed}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Case Deep-Dive */}
        <div className="lg:col-span-2 bg-[#11151C] border border-slate-800 rounded p-4 shadow-md space-y-4">
          <div>
            <div className="flex flex-wrap items-center gap-1.5 mb-1.5 font-mono">
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/30 uppercase">
                CASE STUDY #{activeScenario.scenarioNumber}
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#0B0E14] text-slate-300 border border-slate-800">
                {activeScenario.domain}
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-red-500/10 text-red-300 border border-red-500/30">
                Fines: {activeScenario.totalFinesImposed}
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white">{activeScenario.title}</h3>
            <p className="text-xs text-purple-300 font-semibold mt-0.5 font-mono">
              Historical Action: {activeScenario.historicalCaseName} ({activeScenario.enforcementYear})
            </p>
          </div>

          {/* Executive Summary */}
          <div className="bg-[#0B0E14] p-3 rounded border border-slate-800">
            <h4 className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider mb-1.5">
              Executive Incident Breakdown
            </h4>
            <p className="text-xs text-slate-200 leading-relaxed">
              {activeScenario.executiveSummary}
            </p>
          </div>

          {/* Failure Mechanism vs Multi-Agent Prevention */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-[#0B0E14] p-3 rounded border border-slate-800">
              <h4 className="text-[10px] font-bold font-mono text-red-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Why Legacy Surveillance Failed</span>
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                {activeScenario.failureMechanism}
              </p>
            </div>

            <div className="bg-[#0B0E14] p-3 rounded border border-slate-800">
              <h4 className="text-[10px] font-bold font-mono text-emerald-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <Scale className="w-3.5 h-3.5" />
                <span>How Multi-Agent System Prevents It</span>
              </h4>
              <p className="text-xs text-emerald-200 leading-relaxed">
                {activeScenario.howMultiAgentPrevents}
              </p>
            </div>
          </div>

          {/* Applicable Statutes */}
          <div>
            <h4 className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider mb-2">
              Applicable Regulatory Statutes & Statutory Penalties
            </h4>
            <div className="space-y-2">
              {activeScenario.applicableRules.map((rule, idx) => (
                <div key={idx} className="bg-[#0B0E14] p-2.5 rounded border border-slate-800 text-xs">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-purple-300 font-mono text-[11px]">
                      {rule.regulator} &bull; {rule.ruleCode} - {rule.ruleTitle}
                    </span>
                    <span className="text-[10px] font-mono text-red-400 font-bold">
                      Max: {rule.maxPenaltyPotential}
                    </span>
                  </div>
                  <p className="text-slate-300 text-[11px] leading-relaxed">{rule.statutorySummary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
