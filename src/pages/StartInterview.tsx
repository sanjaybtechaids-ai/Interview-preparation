import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Clock,
  Flag,
  Layers,
  Pause,
  Play,
  Send,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { QUESTION_BANK, selectInterviewQuestions } from '../data/questions';
import { evaluateAnswerLocally } from '../services/evaluator';
import {
  ActiveInterviewDraft,
  Difficulty,
  InterviewCategory,
  InterviewConfig,
  InterviewSession,
  JobRole,
} from '../types';
import { formatDuration, getDifficultyTone, getScoreTone } from '../utils/formatters';
import { Badge } from '../components/common/Badge';
import { Card } from '../components/common/Card';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { EvaluationCard } from '../components/interview/EvaluationCard';

const JOB_ROLES: JobRole[] = [
  'Python Developer',
  'Java Developer',
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'Data Analyst',
  'Data Scientist',
  'Machine Learning Engineer',
  'AI Engineer',
];

const DIFFICULTIES: Difficulty[] = ['Beginner', 'Intermediate', 'Advanced'];

const CATEGORIES: InterviewCategory[] = [
  'Technical',
  'Programming',
  'Data Structures and Algorithms',
  'SQL and Database',
  'Machine Learning',
  'HR Interview',
];

const QUESTION_COUNTS: Array<5 | 10 | 15> = [5, 10, 15];

export const StartInterview: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    state,
    setActiveDraft,
    saveCompletedSession,
    addToast,
  } = useAppContext();

  const [jobRole, setJobRole] = useState<JobRole>(state.profile.targetRole || 'Full Stack Developer');
  const [difficulty, setDifficulty] = useState<Difficulty>('Intermediate');
  const [category, setCategory] = useState<InterviewCategory>('Technical');
  const [numQuestions, setNumQuestions] = useState<5 | 10 | 15>(5);

  const [timerPaused, setTimerPaused] = useState(false);
  const [endDialogOpen, setEndDialogOpen] = useState(false);

  const draft = state.activeDraft;

  // Support launching a single question directly from Question Bank
  useEffect(() => {
    const qId = searchParams.get('questionId');
    if (!qId) return;
    const found = QUESTION_BANK.find((q) => q.id === qId);
    if (found) {
      const quickDraft: ActiveInterviewDraft = {
        id: `session-${Date.now()}`,
        config: {
          jobRole: found.roles[0] || 'Full Stack Developer',
          difficulty: found.difficulty,
          category: found.category,
          numQuestions: 5,
        },
        questionIds: [found.id],
        currentIndex: 0,
        answers: {},
        evaluations: {},
        elapsedSeconds: 0,
        startedAt: new Date().toISOString(),
      };
      setActiveDraft(quickDraft);
      setTimerPaused(false);
      addToast({
        type: 'info',
        title: 'Focused practice started',
        description: found.title,
      });
    }
    setSearchParams({}, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  // Interview timer tick
  useEffect(() => {
    if (!draft || timerPaused) return;
    const interval = window.setInterval(() => {
      setActiveDraft({
        ...draft,
        elapsedSeconds: draft.elapsedSeconds + 1,
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [draft, timerPaused, setActiveDraft]);

  const draftQuestions = useMemo(() => {
    if (!draft) return [];
    const lookup = new Map(QUESTION_BANK.map((q) => [q.id, q]));
    return draft.questionIds
      .map((id) => lookup.get(id))
      .filter((q): q is NonNullable<typeof q> => Boolean(q));
  }, [draft]);

  const handleStartNew = (e: React.FormEvent) => {
    e.preventDefault();
    const config: InterviewConfig = {
      jobRole,
      difficulty,
      category,
      numQuestions,
    };
    const selected = selectInterviewQuestions(config);
    const newDraft: ActiveInterviewDraft = {
      id: `session-${Date.now()}`,
      config,
      questionIds: selected.map((q) => q.id),
      currentIndex: 0,
      answers: {},
      evaluations: {},
      elapsedSeconds: 0,
      startedAt: new Date().toISOString(),
    };
    setActiveDraft(newDraft);
    setTimerPaused(false);
    addToast({
      type: 'info',
      title: 'Interview session started',
      description: `${selected.length} ${difficulty} questions for ${jobRole}`,
    });
  };

  const handleSubmitCurrentAnswer = () => {
    if (!draft) return;
    const currentQ = draftQuestions[draft.currentIndex];
    if (!currentQ) return;

    const answerText = (draft.answers[currentQ.id] || '').trim();
    if (!answerText) {
      addToast({
        type: 'warning',
        title: 'Write an answer first',
        description: 'Enter your explanation in the editor before submitting for evaluation.',
      });
      return;
    }

    const evaluation = evaluateAnswerLocally(currentQ, answerText);
    setActiveDraft({
      ...draft,
      evaluations: {
        ...draft.evaluations,
        [currentQ.id]: evaluation,
      },
    });
    addToast({
      type: 'success',
      title: 'Answer evaluated',
      description: `Rule-based score: ${evaluation.overallScore} / 100`,
    });
  };

  const handleFinishInterview = () => {
    if (!draft) return;
    const evaluatedList = Object.values(draft.evaluations);

    if (evaluatedList.length === 0) {
      // Discard empty draft cleanly
      setActiveDraft(null);
      setEndDialogOpen(false);
      addToast({
        type: 'info',
        title: 'Interview discarded',
        description: 'No answers were submitted, so no empty session was saved.',
      });
      return;
    }

    const overallScore =
      Math.round(
        (evaluatedList.reduce((sum, item) => sum + item.overallScore, 0) /
          evaluatedList.length) *
          10
      ) / 10;

    const completedSession: InterviewSession = {
      id: draft.id,
      title: `${draft.config.jobRole} — ${draft.config.category}`,
      config: draft.config,
      questionIds: draft.questionIds,
      evaluations: draft.evaluations,
      overallScore,
      attemptedCount: evaluatedList.length,
      totalQuestions: draft.questionIds.length,
      durationSeconds: draft.elapsedSeconds,
      startedAt: draft.startedAt,
      completedAt: new Date().toISOString(),
    };

    saveCompletedSession(completedSession);
    setEndDialogOpen(false);
    addToast({
      type: 'success',
      title: 'Interview completed',
      description: `Saved with overall score ${overallScore.toFixed(1)}%`,
    });
    navigate(`/results/${completedSession.id}`);
  };

  // ---------------- Configuration View ----------------
  if (!draft) {
    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <Card padding="lg">
          <div className="border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2 text-indigo-600">
              <Sparkles className="h-4 w-4" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Interview Configuration
              </span>
            </div>
            <h2 className="mt-1 text-lg font-semibold text-navy-900">
              Configure Your Practice Interview
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Select your target role, difficulty, category, and question count. Answers are
              evaluated transparently in your browser using deterministic keyword, concept,
              and structure rules.
            </p>
          </div>

          <form onSubmit={handleStartNew} className="mt-6 space-y-6">
            {/* Job Role */}
            <div>
              <label className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold text-navy-900">
                <Briefcase className="h-3.5 w-3.5 text-slate-400" />
                Job Role
              </label>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {JOB_ROLES.map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setJobRole(role)}
                    className={`rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition ${
                      jobRole === role
                        ? 'border-indigo-600 bg-indigo-50/80 text-indigo-700 ring-1 ring-indigo-600'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            {/* Category */}
            <div>
              <label className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold text-navy-900">
                <Layers className="h-3.5 w-3.5 text-slate-400" />
                Interview Category
              </label>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition ${
                      category === cat
                        ? 'border-indigo-600 bg-indigo-50/80 text-indigo-700 ring-1 ring-indigo-600'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Difficulty & Number of Questions */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold text-navy-900">
                  <Sliders className="h-3.5 w-3.5 text-slate-400" />
                  Difficulty Level
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {DIFFICULTIES.map((diff) => (
                    <button
                      key={diff}
                      type="button"
                      onClick={() => setDifficulty(diff)}
                      className={`rounded-lg border py-2.5 text-center text-xs font-medium transition ${
                        difficulty === diff
                          ? 'border-indigo-600 bg-indigo-50/80 text-indigo-700 ring-1 ring-indigo-600'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {diff}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2.5 block text-xs font-semibold text-navy-900">
                  Number of Questions
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {QUESTION_COUNTS.map((count) => (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setNumQuestions(count)}
                      className={`rounded-lg border py-2.5 text-center text-xs font-medium transition ${
                        numQuestions === count
                          ? 'border-indigo-600 bg-indigo-50/80 text-indigo-700 ring-1 ring-indigo-600'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {count} Questions
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
              <p className="text-xs text-slate-500">
                Ready: <strong className="text-navy-900">{jobRole}</strong> · {category} ·{' '}
                {difficulty} · {numQuestions} questions
              </p>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1"
              >
                <Play className="h-3.5 w-3.5" />
                Start Interview
              </button>
            </div>
          </form>
        </Card>
      </div>
    );
  }

  // ---------------- Active Workspace View ----------------
  const currentQuestion = draftQuestions[draft.currentIndex];
  const totalCount = draftQuestions.length;
  const evaluatedCount = Object.keys(draft.evaluations).length;
  const progressPct = Math.round(((draft.currentIndex + 1) / Math.max(totalCount, 1)) * 100);
  const currentAnswerText = currentQuestion ? draft.answers[currentQuestion.id] || '' : '';
  const currentEvaluation = currentQuestion ? draft.evaluations[currentQuestion.id] : undefined;
  const wordCount = currentAnswerText.trim()
    ? currentAnswerText.trim().split(/\s+/).length
    : 0;

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      {/* Workspace Header & Progress */}
      <Card padding="sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-navy-900">
                {draft.config.jobRole}
              </span>
              <Badge tone={getDifficultyTone(draft.config.difficulty)}>
                {draft.config.difficulty}
              </Badge>
              <Badge tone="slate">{draft.config.category}</Badge>
            </div>
            <p className="text-[11px] text-slate-500">
              Question {draft.currentIndex + 1} of {totalCount} · {evaluatedCount} evaluated
            </p>
          </div>

          <div className="flex items-center gap-2">
            {state.preferences.showTimer && (
              <button
                type="button"
                onClick={() => setTimerPaused((p) => !p)}
                title={timerPaused ? 'Resume timer' : 'Pause timer'}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-xs text-slate-700 hover:bg-slate-100"
              >
                {timerPaused ? <Play className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                <span>{formatDuration(draft.elapsedSeconds)}</span>
                {!timerPaused && <Pause className="h-3 w-3 text-slate-400" />}
              </button>
            )}

            <button
              type="button"
              onClick={() => setEndDialogOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-navy-800"
            >
              <Flag className="h-3.5 w-3.5" />
              End Interview
            </button>
          </div>
        </div>

        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Question Stepper Pills */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {draftQuestions.map((q, idx) => {
            const isCurrent = idx === draft.currentIndex;
            const isEvaluated = Boolean(draft.evaluations[q.id]);
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setActiveDraft({ ...draft, currentIndex: idx })}
                className={`h-7 min-w-[28px] rounded-md border px-2 text-xs font-medium transition ${
                  isCurrent
                    ? 'border-indigo-600 bg-indigo-600 text-white'
                    : isEvaluated
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </Card>

      {/* Active Question & Editor */}
      {currentQuestion && (
        <Card padding="lg" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="indigo">{currentQuestion.topic}</Badge>
              <Badge tone={getDifficultyTone(currentQuestion.difficulty)}>
                {currentQuestion.difficulty}
              </Badge>
              <Badge tone="slate">{currentQuestion.category}</Badge>
            </div>
            {currentEvaluation && (
              <Badge tone={getScoreTone(currentEvaluation.overallScore)}>
                Evaluated: {currentEvaluation.overallScore} / 100
              </Badge>
            )}
          </div>

          <div>
            <h2 className="text-base font-semibold text-navy-900 sm:text-lg">
              {currentQuestion.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {currentQuestion.prompt}
            </p>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label htmlFor="answer-textarea" className="text-xs font-semibold text-navy-900">
                Your Answer
              </label>
              <span className="text-[11px] text-slate-400">
                {wordCount} {wordCount === 1 ? 'word' : 'words'} · Ctrl+Enter to submit
              </span>
            </div>
            <textarea
              id="answer-textarea"
              rows={7}
              value={currentAnswerText}
              onChange={(e) =>
                setActiveDraft({
                  ...draft,
                  answers: {
                    ...draft.answers,
                    [currentQuestion.id]: e.target.value,
                  },
                })
              }
              onKeyDown={(e) => {
                if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                  e.preventDefault();
                  handleSubmitCurrentAnswer();
                }
              }}
              placeholder="Write a clear, structured explanation covering core mechanisms, trade-offs, and a practical example..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/40 p-3.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveDraft({
                    ...draft,
                    currentIndex: Math.max(0, draft.currentIndex - 1),
                  })
                }
                disabled={draft.currentIndex === 0}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Previous
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveDraft({
                    ...draft,
                    currentIndex: Math.min(totalCount - 1, draft.currentIndex + 1),
                  })
                }
                disabled={draft.currentIndex === totalCount - 1}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                Next
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleSubmitCurrentAnswer}
              disabled={!currentAnswerText.trim()}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" />
              {currentEvaluation ? 'Re-evaluate Answer' : 'Submit Answer'}
            </button>
          </div>
        </Card>
      )}

      {currentEvaluation && (
        <EvaluationCard
          evaluation={currentEvaluation}
          showSuggestedAnswer={state.preferences.showSuggestedAnswer}
        />
      )}

      <ConfirmDialog
        open={endDialogOpen}
        title={evaluatedCount > 0 ? 'Finish and save interview?' : 'End interview without saving?'}
        description={
          evaluatedCount > 0
            ? `You have evaluated ${evaluatedCount} of ${totalCount} questions. Ending now will save your session results to Interview History.`
            : 'You have not submitted any answers yet. Ending now will discard this session and return to configuration.'
        }
        confirmLabel={evaluatedCount > 0 ? 'Finish & View Results' : 'Discard Session'}
        destructive={evaluatedCount === 0}
        onConfirm={handleFinishInterview}
        onCancel={() => setEndDialogOpen(false)}
      />
    </div>
  );
};
