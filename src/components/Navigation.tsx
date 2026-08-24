import React from 'react';
import { 
  Activity, 
  BookOpen, 
  Award, 
  FileText, 
  Calendar, 
  Workflow, 
  CheckCircle2, 
  TerminalSquare,
  Sparkles
} from 'lucide-react';

export type TabKey = 'sim' | 'part-a' | 'part-b' | 'part-c' | 'part-d' | 'part-e' | 'part-f' | 'sandbox';

interface NavigationProps {
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
  unresolvedEscalationsCount?: number;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  onTabChange,
  unresolvedEscalationsCount = 0
}) => {
  const tabs = [
    {
      key: 'sim' as TabKey,
      code: 'SIM',
      label: 'Surveillance Grid',
      icon: Activity,
      badge: 'Live 4-Agent',
      badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
    },
    {
      key: 'part-a' as TabKey,
      code: 'A',
      label: 'Part A: Training',
      icon: BookOpen,
      badge: '4 Modules',
      badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/30'
    },
    {
      key: 'part-b' as TabKey,
      code: 'B',
      label: 'Part B: Gamified Lab',
      icon: Award,
      badge: 'Challenges',
      badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/30'
    },
    {
      key: 'part-c' as TabKey,
      code: 'C',
      label: 'Part C: 20 Case Studies',
      icon: FileText,
      badge: '20 Cases',
      badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/30'
    },
    {
      key: 'part-d' as TabKey,
      code: 'D',
      label: 'Part D: 15-Day Roadmap',
      icon: Calendar,
      badge: '15 Days',
      badgeColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30'
    },
    {
      key: 'part-e' as TabKey,
      code: 'E',
      label: 'Part E: No-Code Tools',
      icon: Workflow,
      badge: 'Canvas',
      badgeColor: 'bg-teal-500/10 text-teal-400 border-teal-500/30'
    },
    {
      key: 'part-f' as TabKey,
      code: 'F',
      label: 'Part F: Submission & SAR',
      icon: CheckCircle2,
      badge: 'Audit',
      badgeColor: 'bg-rose-500/10 text-rose-400 border-rose-500/30'
    },
    {
      key: 'sandbox' as TabKey,
      code: 'AI',
      label: 'Custom AI Sandbox',
      icon: TerminalSquare,
      badge: 'Live',
      badgeColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30'
    }
  ];

  return (
    <div className="bg-[#0D1016] border-b border-slate-800 sticky top-14 z-30 overflow-x-auto scrollbar-thin">
      <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6">
        <nav className="flex space-x-1.5 py-1.5 min-w-max" aria-label="Tabs">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => onTabChange(tab.key)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-slate-800/70 text-white font-bold border border-slate-700 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/30 border border-transparent'
                }`}
              >
                <span className={`w-4 text-center font-mono text-[10px] font-bold ${
                  isActive ? 'text-indigo-400' : 'text-slate-600'
                }`}>
                  {tab.code}
                </span>
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-indigo-400' : 'text-slate-500'}`} />
                <span className="tracking-tight">{tab.label}</span>
                {tab.badge && (
                  <span className={`text-[9px] font-mono px-1 py-0.2 rounded border ${tab.badgeColor}`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};
