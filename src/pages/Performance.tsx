import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  Award,
  BarChart3,
  CheckCircle2,
  Eye,
  PlayCircle,
  TrendingUp,
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import {
  computeCategoryStats,
  computeDashboardMetrics,
  computePerformanceTrends,
  computeTopicRecommendations,
} from '../services/analytics';
import { formatDate, getDifficultyTone, getScoreTone } from '../utils/formatters';
import { Badge } from '../components/common/Badge';
import { Card } from '../components/common/Card';
import { EmptyState } from '../components/common/EmptyState';
import { MetricCard } from '../components/dashboard/MetricCard';
import { CategoryBarChart, ScoreTrendChart } from '../components/dashboard/PerformanceCharts';

export const Performance: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useAppContext();
  const { sessions } = state;

  if (sessions.length === 0) {
    return (
      <Card padding="lg">
        <EmptyState
          icon={BarChart3}
          title="Insufficient performance data"
          description="Complete at least one mock interview to unlock score progression charts, category averages, strongest and weakest topics, and improvement recommendations."
          actionLabel="Start Mock Interview"
          onAction={() => navigate('/interview')}
        />
      </Card>
    );
  }

  const metrics = computeDashboardMetrics(sessions);
  const trends = computePerformanceTrends(sessions);
  const categoryStats = computeCategoryStats(sessions);
  const topicRecs = computeTopicRecommendations(sessions);

  const strongestTopics = [...topicRecs].sort((a, b) => b.averageScore - a.averageScore).slice(0, 3);
  const weakestTopics = topicRecs.slice(0, 3);

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Average Interview Score"
          value={metrics.averageScore !== null ? `${metrics.averageScore.toFixed(1)}%` : '—'}
          helper={`Across ${metrics.totalInterviews} sessions`}
          icon={Award}
          accent="indigo"
        />
        <MetricCard
          label="Questions Evaluated"
          value={String(metrics.questionsPracticed)}
          helper="Saved in LocalStorage"
          icon={CheckCircle2}
          accent="blue"
        />
        <MetricCard
          label="Strongest Topic"
          value={strongestTopics[0]?.topic ?? '—'}
          helper={
            strongestTopics[0]
              ? `${strongestTopics[0].averageScore.toFixed(1)}% average`
              : 'No data'
          }
          icon={TrendingUp}
          accent="emerald"
        />
        <MetricCard
          label="Focus Topic"
          value={weakestTopics[0]?.topic ?? '—'}
          helper={
            weakestTopics[0]
              ? `${weakestTopics[0].averageScore.toFixed(1)}% average`
              : 'No data'
          }
          icon={AlertTriangle}
          accent="violet"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card>
          <h3 className="text-sm font-semibold text-navy-900">Score Progression</h3>
          <p className="mb-4 text-xs text-slate-500">
            Chronological interview scores across completed sessions
          </p>
          <ScoreTrendChart data={trends} />
        </Card>

        <Card>
          <h3 className="text-sm font-semibold text-navy-900">Performance by Category</h3>
          <p className="mb-4 text-xs text-slate-500">
            Average score per interview category
          </p>
          <CategoryBarChart data={categoryStats} />
        </Card>
      </div>

      {/* Strongest vs Weakest Topics & Recommendations */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-navy-900">Strongest Topics</h3>
            <Badge tone="emerald">Top Performance</Badge>
          </div>
          {strongestTopics.map((item) => (
            <div
              key={item.topic}
              className="flex items-center justify-between rounded-lg border border-slate-200/80 bg-slate-50/50 p-3"
            >
              <div>
                <p className="text-xs font-semibold text-navy-900">{item.topic}</p>
                <p className="text-[11px] text-slate-500">{item.attempts} questions evaluated</p>
              </div>
              <Badge tone="emerald">{item.averageScore.toFixed(1)}%</Badge>
            </div>
          ))}
        </Card>

        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-navy-900">
              Weakest Topics & Recommendations
            </h3>
            <button
              type="button"
              onClick={() => navigate('/interview')}
              className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-indigo-700"
            >
              <PlayCircle className="h-3.5 w-3.5" />
              Practice
            </button>
          </div>
          {weakestTopics.map((item) => (
            <div
              key={item.topic}
              className="rounded-lg border border-slate-200/80 bg-slate-50/50 p-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-navy-900">{item.topic}</span>
                <Badge tone={getScoreTone(item.averageScore)}>
                  {item.averageScore.toFixed(1)}%
                </Badge>
              </div>
              <p className="mt-1 text-xs text-slate-600">{item.suggestion}</p>
            </div>
          ))}
        </Card>
      </div>

      {/* Completion History */}
      <Card padding="none">
        <div className="border-b border-slate-200 px-5 py-4">
          <h3 className="text-sm font-semibold text-navy-900">Interview Completion History</h3>
          <p className="text-xs text-slate-500">All recorded sessions ordered by completion date</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Role & Category</th>
                <th className="px-5 py-3">Difficulty</th>
                <th className="px-5 py-3">Attempted</th>
                <th className="px-5 py-3">Score</th>
                <th className="px-5 py-3 text-right">Results</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sessions.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50/70">
                  <td className="whitespace-nowrap px-5 py-3 text-slate-600">
                    {formatDate(s.completedAt)}
                  </td>
                  <td className="px-5 py-3">
                    <p className="font-medium text-navy-900">{s.config.jobRole}</p>
                    <p className="text-[11px] text-slate-500">{s.config.category}</p>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3">
                    <Badge tone={getDifficultyTone(s.config.difficulty)}>
                      {s.config.difficulty}
                    </Badge>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 text-slate-600">
                    {s.attemptedCount} / {s.totalQuestions}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3">
                    <Badge tone={getScoreTone(s.overallScore)}>{s.overallScore.toFixed(1)}%</Badge>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => navigate(`/results/${s.id}`)}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View Results
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
