import React from 'react';
import { PROJECT_FACTS } from '../../content/projectFacts';
import { StatusChip } from '../common/StatusChip';
import { X, Users, BookOpen, Layers, CheckCircle, Clock } from 'lucide-react';

interface AboutDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutDrawer: React.FC<AboutDrawerProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <aside 
        className="w-full max-w-lg bg-white dark:bg-[#05080D] border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col font-sans overflow-hidden animate-in slide-in-from-right duration-300 transition-colors"
        aria-label="About VARION"
      >
        {/* Header */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B1524]/50 flex items-center justify-between">
          <div>
            <h2 className="font-mono text-sm font-bold text-slate-900 dark:text-white tracking-wider uppercase">
              Project Information & Attributions
            </h2>
            <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              Team ID {PROJECT_FACTS.identity.teamId} · {PROJECT_FACTS.identity.event}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
            aria-label="Close drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin text-sm font-sans">
          {/* Identity & Scope */}
          <div className="space-y-2.5">
            <h3 className="font-mono text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4" />
              Project Concept & Core Approach
            </h3>
            <p className="text-slate-700 dark:text-slate-200 leading-relaxed text-sm">
              {PROJECT_FACTS.identity.idea}
            </p>
            <p className="text-slate-500 dark:text-slate-400 text-xs font-mono pt-1">
              {PROJECT_FACTS.identity.solutionLine}
            </p>
          </div>

          {/* Team & Faculty Mentor (PART 1: No other roles, no emails or enrollment numbers) */}
          <div className="space-y-2.5">
            <h3 className="font-mono text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Users className="w-4 h-4" />
              Project Team (ID {PROJECT_FACTS.identity.teamId})
            </h3>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 font-mono text-xs transition-colors">
              <div className="text-slate-900 dark:text-white font-bold flex items-center justify-between text-sm">
                <span>{PROJECT_FACTS.identity.team[0].name}</span>
                <span className="text-xs text-sky-600 dark:text-sky-400 font-semibold">Team Leader</span>
              </div>
              {PROJECT_FACTS.identity.team.slice(1).map((m, idx) => (
                <div key={idx} className="text-slate-600 dark:text-slate-300 text-sm">
                  {m.name}
                </div>
              ))}
              <div className="pt-2.5 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                Faculty Mentor: <strong className="text-slate-800 dark:text-slate-200">{PROJECT_FACTS.identity.facultyMentor}</strong>
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {PROJECT_FACTS.identity.institution}
              </div>
            </div>
          </div>

          {/* Datasets Cards with Abstract Textures & No Scores */}
          <div className="space-y-2.5">
            <h3 className="font-mono text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              Evaluated Datasets
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 font-mono text-xs">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 relative overflow-hidden transition-colors">
                <div className="font-bold text-slate-900 dark:text-white text-sm">CICIDS2017</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Canadian Institute for Cybersecurity</div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 relative overflow-hidden transition-colors">
                <div className="font-bold text-slate-900 dark:text-white text-sm">UNSW-NB15</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Cyber Range Lab, UNSW Canberra</div>
              </div>
            </div>
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
              {PROJECT_FACTS.noAdditionalBenchmarksNotice}
            </p>
          </div>

          {/* Project Status: DONE vs PLANNED */}
          <div className="space-y-2.5">
            <h3 className="font-mono text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              Project Status & Milestones
            </h3>
            <div className="space-y-2.5 font-mono text-xs">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2 transition-colors">
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-xs">
                  <CheckCircle className="w-4 h-4" />
                  DONE
                </div>
                {PROJECT_FACTS.projectStatus.done.map((item, idx) => (
                  <div key={idx} className="text-slate-600 dark:text-slate-300 text-xs pl-6">• {item}</div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2 transition-colors">
                <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold text-xs">
                  <Clock className="w-4 h-4" />
                  PLANNED (NEXT ROUND)
                </div>
                {PROJECT_FACTS.projectStatus.planned.map((item, idx) => (
                  <div key={idx} className="text-slate-600 dark:text-slate-300 text-xs pl-6">• {item}</div>
                ))}
                <div className="text-xs text-slate-500 dark:text-slate-400 italic pl-6 pt-1">
                  {PROJECT_FACTS.projectStatus.plannedNotice}
                </div>
              </div>
            </div>
          </div>

          {/* Expected Impact (Tagged TARGET - NOT MEASURED) */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Expected Impact
              </h3>
              <StatusChip label={PROJECT_FACTS.expectedImpact.tag} variant="tag" />
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5 font-mono text-xs text-slate-700 dark:text-slate-300 transition-colors">
              <div>• {PROJECT_FACTS.expectedImpact.zeroDayReductionTarget}</div>
              <div>• {PROJECT_FACTS.expectedImpact.alertFatigueReductionTarget}</div>
            </div>
          </div>

          {/* References & Legal Trademark Line */}
          <div className="space-y-2.5 pt-4 border-t border-slate-200 dark:border-slate-800/80 text-xs">
            <h3 className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" />
              References
            </h3>
            <ul className="space-y-1 text-slate-600 dark:text-slate-400 font-mono text-xs">
              {PROJECT_FACTS.references.map((ref, idx) => (
                <li key={idx}>• {ref.title} ({ref.source})</li>
              ))}
            </ul>

            <div className="pt-2 text-xs font-mono text-slate-500 dark:text-slate-500 leading-normal">
              {PROJECT_FACTS.legalTrademarkLine}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};
