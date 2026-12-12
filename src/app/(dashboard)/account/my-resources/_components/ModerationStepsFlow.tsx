'use client';

import React, { useState } from 'react';
import { Check, Clock, AlertCircle } from 'lucide-react';
import { UserUploadedResource } from '@/types';

export interface NoteModerationProgress {
  score: number;
  activeStep: 1 | 2 | 3 | 4;
  stageLabel: string;
  stageDetail: string;
  step1Done: boolean;
  step2Done: boolean;
  step3Done: boolean;
  step4Done: boolean;
}

/**
 * Computes the 4-step moderation progress (0% to 100%) for a single note status
 * or an aggregate set of notes.
 */
export function getNoteModerationProgress(
  isAccountVerified: boolean,
  status: UserUploadedResource['status']
): NoteModerationProgress {
  if (!isAccountVerified) {
    return {
      score: 0,
      activeStep: 1,
      stageLabel: 'Account Unverified',
      stageDetail: 'Complete & verify your student profile first (0%)',
      step1Done: false,
      step2Done: false,
      step3Done: false,
      step4Done: false,
    };
  }

  switch (status) {
    case 'Published':
      return {
        score: 100,
        activeStep: 4,
        stageLabel: 'Published',
        stageDetail: 'All 4 steps complete — live for selling',
        step1Done: true,
        step2Done: true,
        step3Done: true,
        step4Done: true,
      };
    case 'Unlisted':
      return {
        score: 75,
        activeStep: 4,
        stageLabel: 'Approved (Paused)',
        stageDetail: 'Approved by Admin — toggle Selling to publish (75%)',
        step1Done: true,
        step2Done: true,
        step3Done: true,
        step4Done: false,
      };
    case 'In Review':
      return {
        score: 50,
        activeStep: 2,
        stageLabel: 'Content In Review',
        stageDetail: 'Submitted for Admin quality & syllabus check (50%)',
        step1Done: true,
        step2Done: false,
        step3Done: false,
        step4Done: false,
      };
    case 'Rejected':
      return {
        score: 25,
        activeStep: 2,
        stageLabel: 'Needs Revision (Rejected)',
        stageDetail: 'Rejected by Admin — review feedback, update your PDF, and resubmit',
        step1Done: true,
        step2Done: false,
        step3Done: false,
        step4Done: false,
      };
    case 'Draft':
    default:
      return {
        score: 25,
        activeStep: 2,
        stageLabel: 'Draft (Not Submitted)',
        stageDetail: 'Account verified — submit note for review to reach 50%',
        step1Done: true,
        step2Done: false,
        step3Done: false,
        step4Done: false,
      };
  }
}

interface ModerationStepsFlowProps {
  isAccountVerified: boolean;
  resources: UserUploadedResource[];
  selectedResourceId: string;
  onSelectResourceId: (id: string) => void;
}

/**
 * 4-step note moderation & publishing stepper matching the Profile Stepper UI:
 * Account Verified -> Content In Review -> Approved -> Published (0% to 100%).
 */
export const ModerationStepsFlow: React.FC<ModerationStepsFlowProps> = ({
  isAccountVerified,
  resources,
  selectedResourceId,
  onSelectResourceId,
}) => {
  const unpublishedNotes = resources.filter((r) => r.status !== 'Published');
  const selectedResource =
    selectedResourceId === 'overall'
      ? null
      : resources.find((r) => r.id === selectedResourceId) ?? null;

  // Derive aggregate status when 'overall' is selected
  const overallStatus: UserUploadedResource['status'] = resources.some(
    (r) => r.status === 'Published'
  )
    ? 'Published'
    : resources.some((r) => r.status === 'Unlisted')
      ? 'Unlisted'
      : resources.some((r) => r.status === 'In Review')
        ? 'In Review'
        : 'Draft';

  const progress = getNoteModerationProgress(
    isAccountVerified,
    selectedResource ? selectedResource.status : overallStatus
  );

  const stepsList = [
    {
      step: 1 as const,
      title: 'Account Verified',
      shortTitle: 'Account Verified',
      isCompleted: progress.step1Done,
      badge: progress.step1Done ? 'Done ✓' : '0%',
    },
    {
      step: 2 as const,
      title: 'Content In Review',
      shortTitle: 'Content In Review',
      isCompleted: progress.step2Done,
      badge:
        selectedResource?.status === 'In Review'
          ? 'In Review'
          : progress.step2Done
            ? 'Done ✓'
            : '+25%',
    },
    {
      step: 3 as const,
      title: 'Approved',
      shortTitle: 'Approved',
      isCompleted: progress.step3Done,
      badge: progress.step3Done ? 'Done ✓' : '+25%',
    },
    {
      step: 4 as const,
      title: 'Published',
      shortTitle: 'Published',
      isCompleted: progress.step4Done,
      badge: progress.step4Done
        ? '100% Live'
        : selectedResource?.status === 'Unlisted'
          ? 'Paused'
          : '+25%',
    },
  ];

  const [manualStep, setManualStep] = useState<{
    resourceId: string;
    step: number;
  } | null>(null);

  const focusedStep =
    manualStep && manualStep.resourceId === selectedResourceId
      ? manualStep.step
      : progress.activeStep;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
      {/* Header Row: Active Step, Current Note & 0%-100% Score */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-bold text-slate-600">
              Step <strong className="text-[#003366]">{focusedStep}</strong> of 4 —{' '}
              <span className="text-slate-800 font-extrabold">
                {stepsList[focusedStep - 1].title}
              </span>
            </span>

            <select
              aria-label="Track publishing flow for note"
              value={selectedResourceId}
              onChange={(e) => onSelectResourceId(e.target.value)}
              className="max-w-[230px] px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 text-[11px] font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#84CC16] cursor-pointer truncate"
            >
              <option value="overall">All Notes (Overall Flow)</option>
              {resources.map((res) => {
                const resProg = getNoteModerationProgress(
                  isAccountVerified,
                  res.status
                );
                return (
                  <option key={res.id} value={res.id}>
                    {res.title} — {resProg.stageLabel} ({resProg.score}%)
                  </option>
                );
              })}
            </select>
          </div>

          <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
            {selectedResource ? (
              <>
                <span className="font-bold text-[#003366] truncate max-w-[240px] sm:max-w-sm">
                  {selectedResource.title}
                </span>
                <span>•</span>
                <span>{progress.stageDetail}</span>
              </>
            ) : (
              <span>{progress.stageDetail}</span>
            )}
          </p>
        </div>

        <span className="font-extrabold font-mono text-sm text-[#003366] shrink-0 self-start sm:self-center">
          {progress.score}% Completed
        </span>
      </div>

      {/* Progress Bar (0% to 100%) */}
      <div
        role="progressbar"
        aria-valuenow={progress.score}
        aria-valuemin={0}
        aria-valuemax={100}
        className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200"
      >
        <div
          className="h-full rounded-full transition-all duration-500 bg-gradient-to-r from-[#84CC16] via-[#10B981] to-[#009CD4]"
          style={{ width: `${progress.score}%` }}
        />
      </div>

      {/* 4-Step Stepper Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
        {stepsList.map((s) => {
          const isActive = focusedStep === s.step;
          const isCompleted = s.isCompleted;

          return (
            <button
              key={s.step}
              type="button"
              onClick={() =>
                setManualStep({ resourceId: selectedResourceId, step: s.step })
              }
              className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer relative group ${
                isActive
                  ? 'border-[#003366] bg-[#003366] text-white shadow-md'
                  : isCompleted
                    ? 'border-emerald-200 bg-emerald-50/50 hover:bg-emerald-50 text-emerald-950'
                    : 'border-slate-200 bg-slate-50/70 hover:bg-slate-100 text-slate-700'
              }`}
            >
              <div className="flex items-center justify-between gap-1 mb-1">
                <span
                  className={`w-5 h-5 rounded-full text-[10px] font-black flex items-center justify-center shrink-0 ${
                    isActive
                      ? 'bg-white text-[#003366]'
                      : isCompleted
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {isCompleted ? <Check className="w-3 h-3 stroke-[3]" /> : s.step}
                </span>

                <span
                  className={`text-[9px] font-bold px-1.5 py-0.2 rounded-md ${
                    isActive
                      ? 'bg-white/20 text-[#8BD81B]'
                      : isCompleted
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-200/80 text-slate-500'
                  }`}
                >
                  {s.badge}
                </span>
              </div>

              <div className="text-xs font-bold truncate leading-tight">
                {s.step}. {s.shortTitle}
              </div>
            </button>
          );
        })}
      </div>

      {/* Unpublished / Incomplete Notes Quick Switcher */}
      {unpublishedNotes.length > 0 && (
        <div className="pt-2.5 border-t border-slate-100 flex items-center gap-2 flex-wrap">
          <span className="text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md inline-flex items-center gap-1 shrink-0">
            {unpublishedNotes.some((n) => n.status === 'In Review') ? (
              <Clock className="w-3 h-3 text-amber-600" />
            ) : (
              <AlertCircle className="w-3 h-3 text-amber-600" />
            )}
            <span>Unpublished ({unpublishedNotes.length}):</span>
          </span>

          {unpublishedNotes.map((note) => {
            const noteProg = getNoteModerationProgress(
              isAccountVerified,
              note.status
            );
            const isSelected = selectedResourceId === note.id;
            return (
              <button
                key={note.id}
                type="button"
                onClick={() => onSelectResourceId(note.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer inline-flex items-center gap-1.5 max-w-[240px] ${
                  isSelected
                    ? 'bg-[#003366] text-white border-[#003366] shadow-2xs'
                    : 'bg-slate-50 hover:bg-amber-50/70 text-slate-700 border-slate-200 hover:border-amber-300'
                }`}
                title={`${note.title} — ${noteProg.stageLabel} (${noteProg.score}%)`}
              >
                <span className="truncate">{note.title}</span>
                <span
                  className={`font-mono text-[10px] font-bold px-1.5 py-0.2 rounded shrink-0 ${
                    isSelected
                      ? 'bg-white/20 text-[#8BD81B]'
                      : note.status === 'In Review'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {note.status === 'Unlisted' ? 'Paused' : note.status} ·{' '}
                  {noteProg.score}%
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
