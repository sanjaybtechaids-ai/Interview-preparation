import React from 'react';
import { CheckCircle2, Info, Lightbulb, Sparkles, XCircle } from 'lucide-react';
import { AnswerEvaluation } from '../../types';
import { getScoreTone } from '../../utils/formatters';
import { Badge } from '../common/Badge';
import { Card } from '../common/Card';

interface EvaluationCardProps {
  evaluation: AnswerEvaluation;
  showSuggestedAnswer?: boolean;
}

export const EvaluationCard: React.FC<EvaluationCardProps> = ({
  evaluation,
  showSuggestedAnswer = true,
}) => {
  const tone = getScoreTone(evaluation.overallScore);

  return (
    <Card className="space-y-5 border-indigo-200/70">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-navy-900">
              Rule-Based Demo Evaluation
            </h3>
            <p className="text-[11px] text-slate-500">
              Deterministic local analysis (keyword relevance, concept coverage, length & structure)
            </p>
          </div>
        </div>
        <Badge tone={tone} className="px-2.5 py-1 text-xs font-semibold">
          Score: {evaluation.overallScore} / 100
        </Badge>
      </div>

      {/* Transparent 4-Factor Breakdown */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-lg border border-slate-200/80 bg-slate-50/70 p-3">
          <p className="text-[11px] font-medium text-slate-500">Keyword Relevance</p>
          <p className="mt-1 text-lg font-semibold text-navy-900 tabular-nums">
            {evaluation.breakdown.keywordRelevance}%
          </p>
        </div>
        <div className="rounded-lg border border-slate-200/80 bg-slate-50/70 p-3">
          <p className="text-[11px] font-medium text-slate-500">Concept Coverage</p>
          <p className="mt-1 text-lg font-semibold text-navy-900 tabular-nums">
            {evaluation.breakdown.conceptCoverage}%
          </p>
        </div>
        <div className="rounded-lg border border-slate-200/80 bg-slate-50/70 p-3">
          <p className="text-[11px] font-medium text-slate-500">Completeness</p>
          <p className="mt-1 text-lg font-semibold text-navy-900 tabular-nums">
            {evaluation.breakdown.completeness}%
          </p>
        </div>
        <div className="rounded-lg border border-slate-200/80 bg-slate-50/70 p-3">
          <p className="text-[11px] font-medium text-slate-500">Clarity & Structure</p>
          <p className="mt-1 text-lg font-semibold text-navy-900 tabular-nums">
            {evaluation.breakdown.clarityStructure}%
          </p>
        </div>
      </div>

      {/* Strengths & Missing Concepts */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-emerald-200/70 bg-emerald-50/40 p-3.5">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-900">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
            Strengths & Covered Concepts
          </p>
          <ul className="mt-2 space-y-1 text-xs text-emerald-950/90">
            {evaluation.strengths.map((item, idx) => (
              <li key={idx}>• {item}</li>
            ))}
          </ul>
          {evaluation.matchedConcepts.length > 0 && (
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {evaluation.matchedConcepts.map((c) => (
                <Badge key={c} tone="emerald">
                  {c}
                </Badge>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-lg border border-amber-200/80 bg-amber-50/40 p-3.5">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-amber-900">
            <XCircle className="h-3.5 w-3.5 text-amber-600" />
            Missing Concepts
          </p>
          {evaluation.missingConcepts.length > 0 ? (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {evaluation.missingConcepts.map((c) => (
                <Badge key={c} tone="amber">
                  {c}
                </Badge>
              ))}
            </div>
          ) : (
            <p className="mt-2 text-xs text-emerald-700">
              All expected concepts were covered in your response.
            </p>
          )}
        </div>
      </div>

      {/* Areas for Improvement */}
      <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-3.5">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-navy-900">
          <Lightbulb className="h-3.5 w-3.5 text-indigo-600" />
          Areas for Improvement & Topic Recommendation
        </p>
        <ul className="mt-2 space-y-1 text-xs text-slate-600">
          {evaluation.areasForImprovement.map((item, idx) => (
            <li key={idx}>• {item}</li>
          ))}
        </ul>
        <p className="mt-2.5 border-t border-slate-200/70 pt-2 text-xs text-indigo-700">
          <strong>Study Tip:</strong> {evaluation.topicRecommendation}
        </p>
      </div>

      {/* Suggested Improved Answer */}
      {showSuggestedAnswer && (
        <div className="rounded-lg border border-indigo-100 bg-indigo-50/40 p-3.5">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-indigo-950">
            <Info className="h-3.5 w-3.5 text-indigo-600" />
            Suggested Improved Answer
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
            {evaluation.suggestedAnswer}
          </p>
        </div>
      )}
    </Card>
  );
};
