export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

export function formatDate(iso: string | null | undefined): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatDateTime(iso: string | null | undefined): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function getScoreTone(score: number): 'emerald' | 'indigo' | 'amber' | 'rose' {
  if (score >= 80) return 'emerald';
  if (score >= 65) return 'indigo';
  if (score >= 45) return 'amber';
  return 'rose';
}

export function getDifficultyTone(difficulty: string): 'emerald' | 'amber' | 'rose' | 'slate' {
  if (difficulty === 'Beginner') return 'emerald';
  if (difficulty === 'Intermediate') return 'amber';
  if (difficulty === 'Advanced') return 'rose';
  return 'slate';
}
