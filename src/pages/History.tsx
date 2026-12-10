import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, History as HistoryIcon, PlayCircle, Search, Trash2 } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { InterviewSession } from '../types';
import { formatDateTime, getDifficultyTone, getScoreTone } from '../utils/formatters';
import { Badge } from '../components/common/Badge';
import { Card } from '../components/common/Card';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { EmptyState } from '../components/common/EmptyState';

export const History: React.FC = () => {
  const navigate = useNavigate();
  const { state, deleteSession, addToast } = useAppContext();

  const [search, setSearch] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'highest' | 'lowest'>('newest');
  const [deleteTarget, setDeleteTarget] = useState<InterviewSession | null>(null);

  const filteredSessions = useMemo(() => {
    const term = search.trim().toLowerCase();
    const list = state.sessions.filter((s) => {
      if (difficultyFilter !== 'All' && s.config.difficulty !== difficultyFilter) return false;
      if (term) {
        const hay = `${s.config.jobRole} ${s.config.category} ${s.config.difficulty}`.toLowerCase();
        if (!hay.includes(term)) return false;
      }
      return true;
    });

    if (sortBy === 'oldest') {
      list.sort((a, b) => new Date(a.completedAt).getTime() - new Date(b.completedAt).getTime());
    } else if (sortBy === 'highest') {
      list.sort((a, b) => b.overallScore - a.overallScore);
    } else if (sortBy === 'lowest') {
      list.sort((a, b) => a.overallScore - b.overallScore);
    } else {
      list.sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime());
    }
    return list;
  }, [state.sessions, search, difficultyFilter, sortBy]);

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    deleteSession(deleteTarget.id);
    addToast({
      type: 'success',
      title: 'Session deleted',
      description: `${deleteTarget.config.jobRole} session removed from history.`,
    });
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-5">
      {/* Filter Controls */}
      <Card padding="sm">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="relative md:col-span-6">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by job role or category..."
              className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50/70 pl-9 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              aria-label="Filter by difficulty"
              className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-xs text-slate-700"
            >
              <option value="All">All Difficulties</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as 'newest' | 'oldest' | 'highest' | 'lowest')
              }
              aria-label="Sort sessions"
              className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-xs text-slate-700"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="highest">Highest Score</option>
              <option value="lowest">Lowest Score</option>
            </select>
          </div>
        </div>
      </Card>

      {filteredSessions.length === 0 ? (
        <Card padding="lg">
          <EmptyState
            icon={HistoryIcon}
            title="No interview history found"
            description={
              state.sessions.length === 0
                ? 'Complete your first mock interview to store detailed reports and track scores over time.'
                : 'Try adjusting your search or filter selections.'
            }
            actionLabel="Start New Interview"
            onAction={() => navigate('/interview')}
          />
        </Card>
      ) : (
        <Card padding="none">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
            <p className="text-xs text-slate-500">
              Showing <strong className="text-navy-900">{filteredSessions.length}</strong>{' '}
              completed sessions
            </p>
            <button
              type="button"
              onClick={() => navigate('/interview')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700"
            >
              <PlayCircle className="h-3.5 w-3.5" />
              New Interview
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="px-5 py-3">Date</th>
                  <th className="px-5 py-3">Job Role</th>
                  <th className="px-5 py-3">Difficulty</th>
                  <th className="px-5 py-3">Questions</th>
                  <th className="px-5 py-3">Overall Score</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredSessions.map((session) => (
                  <tr key={session.id} className="hover:bg-slate-50/70">
                    <td className="whitespace-nowrap px-5 py-3.5 text-slate-600">
                      {formatDateTime(session.completedAt)}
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
                    <td className="whitespace-nowrap px-5 py-3.5 text-slate-600">
                      {session.attemptedCount} / {session.totalQuestions}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5">
                      <Badge tone={getScoreTone(session.overallScore)}>
                        {session.overallScore.toFixed(1)}%
                      </Badge>
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => navigate(`/results/${session.id}`)}
                          className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          View Results
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(session)}
                          aria-label={`Delete ${session.title}`}
                          className="rounded-md border border-slate-200 bg-white p-1.5 text-slate-400 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete interview session?"
        description={`This removes the ${deleteTarget?.config.jobRole ?? ''} session from your LocalStorage history permanently.`}
        confirmLabel="Delete Session"
        destructive
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
