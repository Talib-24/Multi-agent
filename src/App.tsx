import React, { useState } from 'react';
import { Header } from './components/Header';
import { Navigation, TabKey } from './components/Navigation';
import { SimulationView } from './views/SimulationView';
import { TrainingView } from './views/TrainingView';
import { GamifiedLabView } from './views/GamifiedLabView';
import { CaseStudiesView } from './views/CaseStudiesView';
import { RoadmapView } from './views/RoadmapView';
import { NoCodeToolsView } from './views/NoCodeToolsView';
import { SubmissionView } from './views/SubmissionView';
import { CustomSandboxView } from './views/CustomSandboxView';
import { ComplianceTutorModal } from './components/ComplianceTutorModal';

export function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('sim');
  const [isTutorOpen, setIsTutorOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0B0E14] text-slate-300 font-sans selection:bg-indigo-500/30 selection:text-indigo-200 flex flex-col">
      {/* High Density Global Header */}
      <Header
        activeTab={activeTab}
        onOpenTutor={() => setIsTutorOpen(true)}
        liveModelMode={true}
        totalAlertsCount={20}
      />

      {/* High Density Navigation Tabs Bar */}
      <Navigation
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Main View Area with High Density Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-5 lg:px-6 py-4">
        {activeTab === 'sim' && <SimulationView />}
        {activeTab === 'part-a' && <TrainingView />}
        {activeTab === 'part-b' && <GamifiedLabView />}
        {activeTab === 'part-c' && <CaseStudiesView />}
        {activeTab === 'part-d' && <RoadmapView />}
        {activeTab === 'part-e' && <NoCodeToolsView />}
        {activeTab === 'part-f' && <SubmissionView />}
        {activeTab === 'sandbox' && <CustomSandboxView />}
      </main>

      {/* AI Compliance Tutor Modal */}
      <ComplianceTutorModal
        isOpen={isTutorOpen}
        onClose={() => setIsTutorOpen(false)}
      />

      {/* High Density Fixed/Sticky Surveillance Footer */}
      <footer className="border-t border-slate-800 bg-[#0D1016] py-2.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Regulatory Compliance Health Gauges */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-2">
              <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">SEC Compliance</span>
              <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="w-full h-full bg-blue-500"></div>
              </div>
              <span className="text-[9px] font-mono text-blue-400">100%</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">OFAC Sanctions</span>
              <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="w-[94%] h-full bg-indigo-500"></div>
              </div>
              <span className="text-[9px] font-mono text-indigo-400">94%</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">FCA Standards</span>
              <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="w-[88%] h-full bg-emerald-500"></div>
              </div>
              <span className="text-[9px] font-mono text-emerald-400">88%</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">FINRA Cross-Market</span>
              <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="w-[96%] h-full bg-amber-500"></div>
              </div>
              <span className="text-[9px] font-mono text-amber-400">96%</span>
            </div>
          </div>

          {/* HITL Escalation Queue Status & Merkle Audit Proof */}
          <div className="flex items-center gap-3">
            <div className="bg-red-500/10 border border-red-500/30 px-2.5 py-0.5 rounded flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse"></span>
              <span className="text-[9px] text-red-400 font-bold tracking-widest uppercase">
                HITL Escalation Queue: (1) Urgent
              </span>
            </div>
            <div className="text-[10px] font-mono text-slate-500 hidden lg:inline">
              SHA-256: 0x8891...b22 &bull; Tier-2 Bank Ops
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
