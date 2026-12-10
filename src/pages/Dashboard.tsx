import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Award,
  BookCheck,
  CheckCircle2,
  Eye,
  Flame,
  Lightbulb,
  PlayCircle,
  TrendingUp,
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import {
  computeActivityByDate,
  computeDashboardMetrics,
  computePerformanceTrends,
  computeTopicRecommendations,
} from '../services/analytics';
import { formatDate, getDifficultyTone, getScoreTone } from '../utils/formatters';
import { Badge } from '../components/common/Badge';
import { Card } from '../components/common/Card';
import { EmptyState } from '../components/common/EmptyState';
import { MetricCard } from '../components/dashboard/MetricCard';
import { ActivityBarChart, ScoreTrendChart } from '../components/dashboard/PerformanceCharts';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useAppContext();
  const { sessions, profile } = state;

  const metrics = computeDashboardMetrics(sessions);
  const trends = computePerformanceTrends(sessions);
  const activity = computeActivityByDate(sessions);
  const topicRecs = computeTopicRecommendations(sessions);
  const recentSessions = sessions.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <Card className="border-indigo-100 bg-gradient-to-r from-white via-indigo-50/40 to-blue-50/40">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              AI Interview Preparation Assistant
            </p>
            <h2 className="mt-1 text-lg font-semibold tracking-tight text-navy-900 sm:text-xl">
              Welcome back, {profile.displayName}! Ready for your next practice session?
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Practice role-based technical and behavioral questions with transparent
              rule-based feedback stored locally in your browser.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigate('/questions')}
              className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
            >
              Explore Question Bank
            </button>
            <button
              type="button"
              onClick={() => navigate('/interview')}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1"
            >
              <PlayCircle className="h-4 w-4" />
              Start New Interview
            </button>
          </div>
        </div>
      </Card>

      {/* Metrics Overview */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Total Interviews Completed"
          value={String(metrics.totalInterviews)}
          helper={
            metrics.totalInterviews > 0
              ? 'Saved in browser LocalStorage'
              : 'Complete a session to track'
          }
          icon={CheckCircle2}
          accent="indigo"
        />
        <MetricCard
          label="Average Performance Score"
          value={metrics.averageScore !== null ? `${metrics.averageScore.toFixed(1)}%` : '—'}
          helper={
            metrics.averageScore !== null
              ? 'Across completed sessions'
              : 'No scored sessions yet'
          }
          icon={Award}
          accent="blue"
        />
        <MetricCard
          label="Questions Practiced"
          value={String(metrics.questionsPracticed)}
          helper={
            metrics.questionsPracticed > 0
              ? 'Evaluated technical & HR answers'
              : 'Start practicing to build history'
          }
          icon={BookCheck}
          accent="violet"
        />
        <MetricCard
          label="Current Learning Streak"
          value={`${metrics.learningStreakDays} ${metrics.learningStreakDays === 1 ? 'day' : 'days'}`}
          helper={
            metrics.learningStreakDays > 0
              ? 'Consecutive days practiced'
              : 'Practice today to start a streak'
          }
          icon={Flame}
          accent="emerald"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-navy-900">Performance Trend</h3>
              <p className="text-xs text-slate-500">
                Overall score progression across completed interviews
              </p>
            </div>
            <Badge tone="indigo">Trend</Badge>
          </div>
          {trends.length > 0 ? (
            <ScoreTrendChart data={trends} />
          ) : (
            <EmptyState
              icon={TrendingUp}
              title="No performance trend yet"
              description="Complete your first mock interview to start tracking your score progression over time."
              actionLabel="Start First Interview"
              onAction={() => navigate('/interview')}
            />
          )}
        </Card>

        <Card>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-navy-900">Interview Activity</h3>
              <p className="text-xs text-slate-500">
                Daily sessions completed and questions practiced
              </p>
            </div>
            <Badge tone="violet">Activity</Badge>
          </div>
          {activity.length > 0 ? (
            <ActivityBarChart data={activity} />
          ) : (
            <EmptyState
              icon={BookCheck}
              title="No practice activity recorded"
              description="Your daily question volume and session counts will appear here once you complete an interview."
            />
          )}
        </Card>
      </div>

      {/* Recent Sessions & Recommended Topics */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card padding="none" className="lg:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-200/80 px-5 py-4">
            <div>
              <h3 className="text-sm font-semibold text-navy-900">Recent Interview Sessions</h3>
              <p className="text-xs text-slate-500">
                Latest completed practice sessions
              </p>
            </div>
            {recentSessions.length > 0 && (
              <button
                type="button"
                onClick={() => navigate('/history')}
                className="text-xs font-medium text-indigo-600 hover:text-indigo-700"
              >
                View all →
              </button>
            )}
          </div>

          {recentSessions.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th className="px-5 py-3">Date</th>
                    <th className="px-5 py-3">Role & Category</th>
                    <th className="px-5 py-3">Difficulty</th>
                    <th className="px-5 py-3">Score</th>
                    <th className="px-5 py-3 text-right">Results</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentSessions.map((session) => (
                    <tr key={session.id} className="hover:bg-slate-50/70">
                      <td className="whitespace-nowrap px-5 py-3.5 text-slate-600">
                        {formatDate(session.completedAt)}
                      </td>
                      <td className="px-5 py-3.5">
                        <p className="font-medium text-navy-900">{session.config.jobRole}</p>
                        <p className="text-[11px] text-slate-500">{session.config.category}</p>
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5">
                        <Badge tone={getDifficultyTone(session.config.difficulty)}>
                          {session.config.difficulty}
                        </Badge>
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5">
                        <Badge tone={getScoreTone(session.overallScore)}>
                          {session.overallScore.toFixed(1)}%
                        </Badge>
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => navigate(`/results/${session.id}`)}
                          className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-6">
              <EmptyState
                icon={PlayCircle}
                title="No completed interviews yet"
                description="Configure a role, category, and question count to start your first interview session."
                actionLabel="Start New Interview"
                onAction={() => navigate('/interview')}
              />
            </div>
          )}
        </Card>

        {/* Recommended Topics to Improve */}
        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-navy-900">
                Recommended Topics to Improve
              </h3>
              <p className="text-xs text-slate-500">Lowest-scoring topics first</p>
            </div>
            <Lightbulb className="h-4 w-4 text-indigo-600" />
          </div>

          {topicRecs.length > 0 ? (
            <div className="space-y-3">
              {topicRecs.slice(0, 4).map((rec) => (
                <div
                  key={rec.topic}
                  className="rounded-lg border border-slate-200/80 bg-slate-50/60 p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-navy-900">{rec.topic}</span>
                    <Badge tone={getScoreTone(rec.averageScore)}>
                      {rec.averageScore.toFixed(1)}%
                    </Badge>
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                    {rec.suggestion}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Lightbulb}
              title="Recommendations await practice"
              description="Once you submit evaluated answers, your lowest-scoring topics and study tips will appear here."
            />
          )}
        </Card>
      </div>
    </div>
  );
};
