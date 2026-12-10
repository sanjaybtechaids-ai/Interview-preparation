import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Clock,
  Lightbulb,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { QUESTION_BANK } from '../data/questions';
import { formatDateTime, formatDuration, getDifficultyTone, getScoreTone } from '../utils/formatters';
import { Badge } from '../components/common/Badge';
import { Card } from '../components/common/Card';
import { EmptyState } from '../components/common/EmptyState';

export const Results: React.FC = () => {
  const { sessionId } = useParams<{ sessionId: string }>();
  const navigate = useNavigate();
  const { state } = useAppContext();

  const session = state.sessions.find((s) => s.id === sessionId);

  if (!session) {
    return (
      <Card padding="lg">
        <EmptyState
          icon={Award}
          title="Interview session not found"
          description="This session may have been deleted or cleared from LocalStorage."
          actionLabel="Back to Dashboard"
          onAction={() => navigate('/')}
        />
      </Card>
    );
  }

  const questionLookup = new Map(QUESTION_BANK.map((q) => [q.id, q]));
  const evaluations = Object.values(session.evaluations);

  const coveredConcepts = Array.from(
    new Set(evaluations.flatMap((ev) => ev.matchedConcepts))
  );
  const missingConcepts = Array.from(
    new Set(evaluations.flatMap((ev) => ev.missingConcepts))
  );
  const suggestedTopics = Array.from(
    new Set(
      evaluations
        .filter((ev) => ev.overallScore < 80)
        .map((ev) => {
          const q = questionLookup.get(ev.questionId);
          return q ? `${q.topic}: ${q.learningTip}` : ev.topicRecommendation;
        })
    )
  );

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header Summary Card */}
      <Card padding="lg" className="border-indigo-200/80">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <div className="flex items-center gap-2 text-emerald-600">
              <CheckCircle2 className="h-4 w-4" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Session Completed
              </span>
            </div>
            <h2 className="mt-1 text-xl font-semibold text-navy-900">{session.title}</h2>
            <p className="mt-1 text-xs text-slate-500">
              Completed on {formatDateTime(session.completedAt)} · Rule-based browser evaluation
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={getDifficultyTone(session.config.difficulty)}>
              {session.config.difficulty}
            </Badge>
            <Badge tone={getScoreTone(session.overallScore)} className="px-3 py-1 text-xs font-semibold">
              Overall Score: {session.overallScore.toFixed(1)}%
            </Badge>
          </div>
        </div>

        {/* Summary Metrics */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
            <p className="text-xs text-slate-500">Overall Score</p>
            <p className="mt-1 text-2xl font-semibold text-navy-900 tabular-nums">
              {session.overallScore.toFixed(1)}%
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
            <p className="text-xs text-slate-500">Questions Attempted</p>
            <p className="mt-1 text-2xl font-semibold text-navy-900 tabular-nums">
              {session.attemptedCount} / {session.totalQuestions}
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
            <p className="flex items-center gap-1 text-xs text-slate-500">
              <Clock className="h-3.5 w-3.5" />
              Time Spent
            </p>
            <p className="mt-1 font-mono text-2xl font-semibold text-navy-900">
              {formatDuration(session.durationSeconds)}
            </p>
          </div>
        </div>

        {/* Covered vs Missing Concepts */}
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-emerald-200/70 bg-emerald-50/40 p-4">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-900">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Correctly Covered Concepts ({coveredConcepts.length})
            </p>
            {coveredConcepts.length > 0 ? (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {coveredConcepts.map((c) => (
                  <Badge key={c} tone="emerald">
                    {c}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-xs text-slate-500">
                No expected concepts were matched across submitted responses.
              </p>
            )}
          </div>

          <div className="rounded-lg border border-amber-200/80 bg-amber-50/40 p-4">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-amber-900">
              <XCircle className="h-4 w-4 text-amber-600" />
              Areas Requiring Improvement ({missingConcepts.length})
            </p>
            {missingConcepts.length > 0 ? (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {missingConcepts.map((c) => (
                  <Badge key={c} tone="amber">
                    {c}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-xs text-emerald-700">
                Great coverage—no major concepts missed in evaluated answers.
              </p>
            )}
          </div>
        </div>

        {/* Suggested Learning Topics */}
        {suggestedTopics.length > 0 && (
          <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50/60 p-4">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-navy-900">
              <Lightbulb className="h-4 w-4 text-indigo-600" />
              Suggested Learning Topics
            </p>
            <ul className="mt-2 space-y-1 text-xs text-slate-600">
              {suggestedTopics.map((tip, idx) => (
                <li key={idx}>• {tip}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Dashboard
          </button>
          <button
            type="button"
            onClick={() => navigate('/interview')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-indigo-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Retry Interview
          </button>
        </div>
      </Card>

      {/* Question-Wise Breakdown */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-navy-900">Question-Wise Evaluation</h3>
        {session.questionIds.map((qId, idx) => {
          const q = questionLookup.get(qId);
          const ev = session.evaluations[qId];
          if (!q) return null;

          return (
            <Card key={qId} className="space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-semibold text-indigo-600">
                    Question {idx + 1} · {q.topic} · {q.difficulty}
                  </span>
                  <h4 className="mt-0.5 text-sm font-semibold text-navy-900">{q.title}</h4>
                </div>
                {ev ? (
                  <Badge tone={getScoreTone(ev.overallScore)}>
                    Score: {ev.overallScore} / 100
                  </Badge>
                ) : (
                  <Badge tone="slate">Not Attempted</Badge>
                )}
              </div>

              <p className="text-xs leading-relaxed text-slate-600">{q.prompt}</p>

              {ev ? (
                <div className="space-y-3 border-t border-slate-100 pt-3">
                  <div className="rounded-lg border border-slate-200/70 bg-slate-50 p-3">
                    <p className="text-[11px] font-medium text-slate-500">Your Answer</p>
                    <p className="mt-1 whitespace-pre-wrap text-xs text-slate-800">
                      {ev.answerText}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 text-xs text-slate-600">
                    <span>
                      Keywords: <strong className="text-navy-900">{ev.breakdown.keywordRelevance}%</strong>
                    </span>
                    <span>
                      Concepts: <strong className="text-navy-900">{ev.breakdown.conceptCoverage}%</strong>
                    </span>
                    <span>
                      Completeness: <strong className="text-navy-900">{ev.breakdown.completeness}%</strong>
                    </span>
                    <span>
                      Clarity: <strong className="text-navy-900">{ev.breakdown.clarityStructure}%</strong>
                    </span>
                  </div>

                  <div className="rounded-lg border border-indigo-100 bg-indigo-50/40 p-3">
                    <p className="text-[11px] font-semibold text-indigo-950">
                      Suggested Improved Answer
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700">
                      {ev.suggestedAnswer}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-xs italic text-slate-400">
                  Skipped during this session.
                </p>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
};
