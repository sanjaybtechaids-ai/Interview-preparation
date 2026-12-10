import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Bookmark, BookOpen, ChevronDown, ChevronUp, Play, Search } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { QUESTION_BANK } from '../data/questions';
import { getDifficultyTone } from '../utils/formatters';
import { Badge } from '../components/common/Badge';
import { Card } from '../components/common/Card';
import { EmptyState } from '../components/common/EmptyState';

export const QuestionBank: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { state, toggleBookmark, addToast } = useAppContext();

  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState('All');
  const [difficulty, setDifficulty] = useState('All');
  const [role, setRole] = useState('All');
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    const param = searchParams.get('search');
    if (param !== null) setSearch(param);
  }, [searchParams]);

  const allCategories = useMemo(
    () => Array.from(new Set(QUESTION_BANK.map((q) => q.category))),
    []
  );
  const allRoles = useMemo(
    () => Array.from(new Set(QUESTION_BANK.flatMap((q) => q.roles))).sort(),
    []
  );

  const filteredQuestions = useMemo(() => {
    const term = search.trim().toLowerCase();
    return QUESTION_BANK.filter((q) => {
      if (category !== 'All' && q.category !== category) return false;
      if (difficulty !== 'All' && q.difficulty !== difficulty) return false;
      if (role !== 'All' && !q.roles.includes(role as never)) return false;
      if (bookmarkedOnly && !state.bookmarkedQuestionIds.includes(q.id)) return false;
      if (term) {
        const hay = `${q.title} ${q.prompt} ${q.topic} ${q.category} ${q.keywords.join(' ')}`.toLowerCase();
        if (!hay.includes(term)) return false;
      }
      return true;
    });
  }, [search, category, difficulty, role, bookmarkedOnly, state.bookmarkedQuestionIds]);

  const handleBookmark = (id: string, title: string) => {
    const isNowBookmarked = toggleBookmark(id);
    addToast({
      type: 'info',
      title: isNowBookmarked ? 'Question bookmarked' : 'Bookmark removed',
      description: title,
    });
  };

  return (
    <div className="space-y-5">
      {/* Search & Filters */}
      <Card padding="sm">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="relative md:col-span-4">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search questions, topics, or keywords..."
              className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50/70 pl-9 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Filter by category"
              className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-xs text-slate-700"
            >
              <option value="All">All Categories</option>
              {allCategories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              aria-label="Filter by difficulty"
              className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-xs text-slate-700"
            >
              <option value="All">All Difficulties</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              aria-label="Filter by role"
              className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-xs text-slate-700"
            >
              <option value="All">All Roles</option>
              {allRoles.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <button
              type="button"
              onClick={() => setBookmarkedOnly((b) => !b)}
              className={`flex h-9 w-full items-center justify-center gap-1.5 rounded-lg border text-xs font-medium transition ${
                bookmarkedOnly
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${bookmarkedOnly ? 'fill-indigo-600' : ''}`} />
              Saved
            </button>
          </div>
        </div>
      </Card>

      {filteredQuestions.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No matching questions found"
          description="Clear one or more filters to browse the full question bank."
          actionLabel="Reset Filters"
          onAction={() => {
            setSearch('');
            setCategory('All');
            setDifficulty('All');
            setRole('All');
            setBookmarkedOnly(false);
          }}
        />
      ) : (
        <div className="space-y-3">
          <p className="text-xs text-slate-500">
            Showing <strong className="text-navy-900">{filteredQuestions.length}</strong> sample
            interview questions
          </p>

          {filteredQuestions.map((q) => {
            const isBookmarked = state.bookmarkedQuestionIds.includes(q.id);
            const isExpanded = expandedId === q.id;
            return (
              <Card key={q.id} className="transition-shadow hover:shadow-card-hover">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone="indigo">{q.topic}</Badge>
                      <Badge tone={getDifficultyTone(q.difficulty)}>{q.difficulty}</Badge>
                      <Badge tone="slate">{q.category}</Badge>
                    </div>
                    <h3 className="text-sm font-semibold text-navy-900">{q.title}</h3>
                    <p className="text-xs leading-relaxed text-slate-600">{q.prompt}</p>
                    <p className="text-[11px] text-slate-400">
                      Roles: {q.roles.slice(0, 3).join(', ')}
                      {q.roles.length > 3 ? ` +${q.roles.length - 3} more` : ''}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-end">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleBookmark(q.id, q.title)}
                        aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark question'}
                        className={`rounded-lg border p-2 transition ${
                          isBookmarked
                            ? 'border-indigo-200 bg-indigo-50 text-indigo-600'
                            : 'border-slate-200 bg-white text-slate-400 hover:bg-slate-50 hover:text-slate-700'
                        }`}
                      >
                        <Bookmark
                          className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-indigo-600' : ''}`}
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate(`/interview?questionId=${encodeURIComponent(q.id)}`)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white shadow-sm hover:bg-indigo-700"
                      >
                        <Play className="h-3 w-3" />
                        Practice
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : q.id)}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-indigo-600"
                    >
                      {isExpanded ? (
                        <>
                          Hide details <ChevronUp className="h-3 w-3" />
                        </>
                      ) : (
                        <>
                          Concepts & sample answer <ChevronDown className="h-3 w-3" />
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="mt-4 space-y-3 border-t border-slate-100 pt-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Expected Concepts
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {q.expectedConcepts.map((c) => (
                          <Badge key={c} tone="violet">
                            {c}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-lg border border-slate-200/80 bg-slate-50/70 p-3">
                      <p className="text-[11px] font-semibold text-navy-900">
                        Sample Answer / Explanation
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {q.sampleAnswer}
                      </p>
                    </div>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};
