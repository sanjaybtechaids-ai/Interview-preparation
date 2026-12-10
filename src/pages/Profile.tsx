import React, { useEffect, useState } from 'react';
import { Briefcase, Save, User } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { JobRole, UserProfile } from '../types';
import { Badge } from '../components/common/Badge';
import { Card } from '../components/common/Card';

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

export const Profile: React.FC = () => {
  const { state, updateProfile, addToast } = useAppContext();
  const [form, setForm] = useState<UserProfile>(state.profile);

  useEffect(() => {
    setForm(state.profile);
  }, [state.profile]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.displayName.trim()) {
      addToast({
        type: 'warning',
        title: 'Display name required',
        description: 'Please enter a valid display name.',
      });
      return;
    }
    updateProfile({
      ...form,
      displayName: form.displayName.trim(),
      headline: form.headline.trim() || 'Interview Candidate',
      bio: form.bio.trim(),
    });
    addToast({
      type: 'success',
      title: 'Profile updated',
      description: 'Saved to browser LocalStorage.',
    });
  };

  const initials = (form.displayName || 'AM')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Card>
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-lg font-semibold text-white">
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-semibold text-navy-900">{form.displayName}</h2>
              <Badge tone="indigo">{form.targetRole}</Badge>
            </div>
            <p className="mt-0.5 text-xs text-slate-500">{form.headline}</p>
            <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
              <Briefcase className="h-3.5 w-3.5 text-slate-400" />
              <span>{state.sessions.length} completed interviews saved locally</span>
            </div>
          </div>
        </div>
      </Card>

      <Card padding="lg">
        <div className="mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
          <User className="h-4 w-4 text-indigo-600" />
          <h3 className="text-sm font-semibold text-navy-900">Edit Profile</h3>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="displayName" className="mb-1 block text-xs font-medium text-slate-700">
                Display Name
              </label>
              <input
                id="displayName"
                type="text"
                required
                value={form.displayName}
                onChange={(e) => setForm({ ...form, displayName: e.target.value })}
                className="h-9 w-full rounded-lg border border-slate-200 px-3 text-xs text-navy-900 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="headline" className="mb-1 block text-xs font-medium text-slate-700">
                Headline
              </label>
              <input
                id="headline"
                type="text"
                value={form.headline}
                onChange={(e) => setForm({ ...form, headline: e.target.value })}
                className="h-9 w-full rounded-lg border border-slate-200 px-3 text-xs text-navy-900 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="targetRole" className="mb-1 block text-xs font-medium text-slate-700">
              Default Target Role
            </label>
            <select
              id="targetRole"
              value={form.targetRole}
              onChange={(e) => setForm({ ...form, targetRole: e.target.value as JobRole })}
              className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-navy-900 focus:border-indigo-500 focus:outline-none"
            >
              {JOB_ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="bio" className="mb-1 block text-xs font-medium text-slate-700">
              Preparation Notes / Bio
            </label>
            <textarea
              id="bio"
              rows={3}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              className="w-full rounded-lg border border-slate-200 p-3 text-xs text-navy-900 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div className="flex justify-end border-t border-slate-100 pt-4">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-indigo-700"
            >
              <Save className="h-3.5 w-3.5" />
              Save Profile
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
};
