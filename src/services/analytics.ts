import { QUESTION_BANK } from '../data/questions';
import { InterviewSession, QuestionTopic } from '../types';

export interface DashboardMetrics {
  totalInterviews: number;
  averageScore: number | null;
  questionsPracticed: number;
  learningStreakDays: number;
}

export interface TrendPoint {
  sessionLabel: string;
  date: string;
  score: number;
  role: string;
}

export interface CategoryStat {
  category: string;
  averageScore: number;
  attempts: number;
}

export interface TopicRecommendation {
  topic: QuestionTopic;
  averageScore: number;
  attempts: number;
  suggestion: string;
}

function toDayKey(isoDate: string): string {
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return '';
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function calculateLearningStreak(sessions: InterviewSession[]): number {
  if (sessions.length === 0) return 0;

  const uniqueDays = new Set(
    sessions.map((s) => toDayKey(s.completedAt)).filter(Boolean)
  );
  if (uniqueDays.size === 0) return 0;

  const today = new Date();
  const todayKey = toDayKey(today.toISOString());
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = toDayKey(yesterday.toISOString());

  // Streak must end today or yesterday to be active
  let cursor: Date | null = null;
  if (uniqueDays.has(todayKey)) {
    cursor = new Date(today);
  } else if (uniqueDays.has(yesterdayKey)) {
    cursor = yesterday;
  } else {
    return 0;
  }

  let streak = 0;
  while (cursor && uniqueDays.has(toDayKey(cursor.toISOString()))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function computeDashboardMetrics(sessions: InterviewSession[]): DashboardMetrics {
  const totalInterviews = sessions.length;
  const averageScore =
    totalInterviews > 0
      ? Math.round(
          (sessions.reduce((sum, s) => sum + s.overallScore, 0) / totalInterviews) * 10
        ) / 10
      : null;
  const questionsPracticed = sessions.reduce((sum, s) => sum + s.attemptedCount, 0);
  const learningStreakDays = calculateLearningStreak(sessions);

  return {
    totalInterviews,
    averageScore,
    questionsPracticed,
    learningStreakDays,
  };
}

export function computePerformanceTrends(sessions: InterviewSession[]): TrendPoint[] {
  const sorted = [...sessions].sort(
    (a, b) => new Date(a.completedAt).getTime() - new Date(b.completedAt).getTime()
  );

  return sorted.map((s, idx) => ({
    sessionLabel: `Session ${idx + 1}`,
    date: toDayKey(s.completedAt),
    score: s.overallScore,
    role: s.config.jobRole,
  }));
}

export function computeActivityByDate(
  sessions: InterviewSession[]
): Array<{ date: string; interviews: number; questions: number }> {
  const byDate = new Map<string, { interviews: number; questions: number }>();

  const sorted = [...sessions].sort(
    (a, b) => new Date(a.completedAt).getTime() - new Date(b.completedAt).getTime()
  );

  for (const s of sorted) {
    const key = toDayKey(s.completedAt);
    const prev = byDate.get(key) ?? { interviews: 0, questions: 0 };
    byDate.set(key, {
      interviews: prev.interviews + 1,
      questions: prev.questions + s.attemptedCount,
    });
  }

  return Array.from(byDate.entries()).map(([date, vals]) => ({
    date,
    ...vals,
  }));
}

export function computeCategoryStats(sessions: InterviewSession[]): CategoryStat[] {
  const questionLookup = new Map(QUESTION_BANK.map((q) => [q.id, q]));
  const map = new Map<string, { total: number; count: number }>();

  for (const session of sessions) {
    for (const evaluation of Object.values(session.evaluations)) {
      const q = questionLookup.get(evaluation.questionId);
      const cat = q?.category ?? session.config.category;
      const entry = map.get(cat) ?? { total: 0, count: 0 };
      map.set(cat, {
        total: entry.total + evaluation.overallScore,
        count: entry.count + 1,
      });
    }
  }

  return Array.from(map.entries())
    .map(([category, val]) => ({
      category,
      averageScore: Math.round((val.total / val.count) * 10) / 10,
      attempts: val.count,
    }))
    .sort((a, b) => b.averageScore - a.averageScore);
}

export function computeTopicRecommendations(
  sessions: InterviewSession[]
): TopicRecommendation[] {
  const questionLookup = new Map(QUESTION_BANK.map((q) => [q.id, q]));
  const map = new Map<QuestionTopic, { total: number; count: number; tip: string }>();

  for (const session of sessions) {
    for (const evaluation of Object.values(session.evaluations)) {
      const q = questionLookup.get(evaluation.questionId);
      if (!q) continue;
      const prev = map.get(q.topic) ?? { total: 0, count: 0, tip: q.learningTip };
      map.set(q.topic, {
        total: prev.total + evaluation.overallScore,
        count: prev.count + 1,
        tip: evaluation.overallScore < 75 ? q.learningTip : prev.tip,
      });
    }
  }

  return Array.from(map.entries())
    .map(([topic, val]) => {
      const avg = Math.round((val.total / val.count) * 10) / 10;
      const suggestion =
        avg < 60
          ? `Needs focus: ${val.tip}`
          : avg < 80
            ? `Solid progress: ${val.tip}`
            : `Strong performance in ${topic}. Try Advanced questions next.`;
      return {
        topic,
        averageScore: avg,
        attempts: val.count,
        suggestion,
      };
    })
    .sort((a, b) => a.averageScore - b.averageScore);
}
