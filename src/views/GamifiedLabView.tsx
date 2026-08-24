import React, { useState } from 'react';
import { COMPLIANCE_CHALLENGES } from '../data/gamifiedChallenges';
import { Award, CheckCircle2, XCircle, HelpCircle, Trophy, Zap, Shield, Sparkles, RefreshCw } from 'lucide-react';

export const GamifiedLabView: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [totalScore, setTotalScore] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);

  const currentChallenge = COMPLIANCE_CHALLENGES[currentIdx];

  const handleSelectOption = (optId: string) => {
    if (submitted) return;
    setSelectedOptionId(optId);
  };

  const handleSubmitAnswer = () => {
    if (!selectedOptionId || submitted) return;
    setSubmitted(true);
    setAnsweredCount((prev) => prev + 1);

    const chosen = currentChallenge.options.find((o) => o.id === selectedOptionId);
    if (chosen && chosen.isCorrect) {
      setTotalScore((prev) => prev + currentChallenge.points);
      setCorrectCount((prev) => prev + 1);
    }
  };

  const handleNextChallenge = () => {
    setSelectedOptionId(null);
    setSubmitted(false);
    if (currentIdx < COMPLIANCE_CHALLENGES.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setCurrentIdx(0);
    }
  };

  const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 100;

  const getRankBadge = () => {
    if (totalScore >= 500) return { title: 'Chief Compliance Officer (L3)', color: 'text-amber-400 border-amber-500/30 bg-amber-500/10' };
    if (totalScore >= 300) return { title: 'Senior Surveillance Officer (L2)', color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10' };
    if (totalScore >= 100) return { title: 'Surveillance Analyst (L1)', color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10' };
    return { title: 'Compliance Trainee', color: 'text-slate-400 border-slate-700 bg-slate-800' };
  };

  const rank = getRankBadge();

  return (
    <div className="space-y-4">
      {/* Header & Gamification Scoreboard */}
      <div className="bg-[#11151C] border border-slate-800 rounded p-3 sm:p-4 shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded bg-amber-500/10 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <Trophy className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30 uppercase">
                  PART B
                </span>
                <h2 className="text-xs sm:text-sm font-bold text-white tracking-tight uppercase">
                  Gamified Compliance Officer Lab
                </h2>
                <span className={`text-[9px] font-mono font-bold px-1.5 py-0.2 rounded border ${rank.color}`}>
                  {rank.title}
                </span>
              </div>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-0.5">
                Adjudicate critical real-world regulatory incidents under live time and statutory constraints
              </p>
            </div>
          </div>

          {/* Stats Badges */}
          <div className="flex items-center gap-2 font-mono">
            <div className="bg-[#0B0E14] px-3 py-1.5 rounded border border-slate-800 text-center">
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">Total Score</span>
              <span className="text-sm font-bold text-amber-400">{totalScore} PTS</span>
            </div>
            <div className="bg-[#0B0E14] px-3 py-1.5 rounded border border-slate-800 text-center">
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">Accuracy</span>
              <span className="text-sm font-bold text-emerald-400">{accuracy}%</span>
            </div>
            <div className="bg-[#0B0E14] px-3 py-1.5 rounded border border-slate-800 text-center">
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">Solved</span>
              <span className="text-sm font-bold text-cyan-400">{correctCount}/{COMPLIANCE_CHALLENGES.length}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Challenge Card */}
      <div className="bg-[#11151C] border border-slate-800 rounded p-4 shadow-md space-y-4">
        <div className="flex items-center justify-between pb-2.5 border-b border-slate-800 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30 uppercase">
              Challenge #{currentIdx + 1} of {COMPLIANCE_CHALLENGES.length}
            </span>
            <span className="text-slate-400 font-mono text-[11px]">Role: {currentChallenge.roleContext}</span>
          </div>
          <span className="text-emerald-400 font-mono font-bold text-xs">+{currentChallenge.points} Points</span>
        </div>

        {/* Question Text */}
        <div className="bg-[#0B0E14] p-3 rounded border border-slate-800">
          <h3 className="text-xs sm:text-sm font-bold text-white leading-relaxed">
            {currentChallenge.question}
          </h3>
          <span className="text-[10px] font-mono text-cyan-400 font-medium mt-1.5 block">
            Statutory Governing Body: {currentChallenge.regulatoryReference}
          </span>
        </div>

        {/* Options */}
        <div className="space-y-2">
          {currentChallenge.options.map((option) => {
            const isSelected = selectedOptionId === option.id;
            let optionStyle = 'bg-[#0B0E14] border-slate-800 text-slate-300 hover:border-slate-700';

            if (submitted) {
              if (option.isCorrect) {
                optionStyle = 'bg-emerald-950/40 border-emerald-500 text-emerald-200 ring-1 ring-emerald-500/50';
              } else if (isSelected && !option.isCorrect) {
                optionStyle = 'bg-red-950/40 border-red-500 text-red-200 ring-1 ring-red-500/50';
              }
            } else if (isSelected) {
              optionStyle = 'bg-amber-950/40 border-amber-500 text-white ring-1 ring-amber-500/50';
            }

            return (
              <div
                key={option.id}
                onClick={() => handleSelectOption(option.id)}
                className={`p-3 rounded border transition-all cursor-pointer ${optionStyle}`}
              >
                <div className="flex items-start gap-2.5 text-xs">
                  <div className="mt-0.5">
                    {submitted ? (
                      option.isCorrect ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      ) : isSelected ? (
                        <XCircle className="w-3.5 h-3.5 text-red-400" />
                      ) : (
                        <span className="w-3.5 h-3.5 rounded-full border border-slate-700 inline-block"></span>
                      )
                    ) : (
                      <span className={`w-3.5 h-3.5 rounded-full border inline-block ${isSelected ? 'border-amber-400 bg-amber-400' : 'border-slate-600'}`}></span>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium leading-relaxed">{option.label}</p>
                    {submitted && (
                      <p className={`text-[11px] mt-1.5 pt-1.5 border-t font-sans leading-relaxed ${
                        option.isCorrect ? 'border-emerald-500/30 text-emerald-300' : 'border-red-500/30 text-red-300'
                      }`}>
                        {option.rationale}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Card Footer Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-800">
          <span className="text-[11px] font-mono text-slate-500">
            {submitted ? 'Review statutory rationale above' : 'Select an option and adjudicate'}
          </span>

          {!submitted ? (
            <button
              onClick={handleSubmitAnswer}
              disabled={!selectedOptionId}
              className="px-4 py-1.5 rounded bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs transition cursor-pointer disabled:opacity-50"
            >
              Submit Compliance Decision
            </button>
          ) : (
            <button
              onClick={handleNextChallenge}
              className="px-4 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition cursor-pointer"
            >
              {currentIdx < COMPLIANCE_CHALLENGES.length - 1 ? 'Next Challenge →' : 'Restart Quiz Series ↺'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
