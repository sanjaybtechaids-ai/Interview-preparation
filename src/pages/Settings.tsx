import React, { useEffect, useState } from 'react';
import { RotateCcw, Save, Sliders, Trash2 } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { UserPreferences } from '../types';
import { Card } from '../components/common/Card';
import { ConfirmDialog } from '../components/common/ConfirmDialog';

export const Settings: React.FC = () => {
  const {
    state,
    updatePreferences,
    clearInterviewHistory,
    resetApplicationData,
    addToast,
  } = useAppContext();

  const [prefs, setPrefs] = useState<UserPreferences>(state.preferences);
  const [clearDialogOpen, setClearDialogOpen] = useState(false);
  const [resetDialogOpen, setResetDialogOpen] = useState(false);

  useEffect(() => {
    setPrefs(state.preferences);
  }, [state.preferences]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updatePreferences(prefs);
    addToast({
      type: 'success',
      title: 'Preferences saved',
      description: 'Workspace settings updated in LocalStorage.',
    });
  };

  const handleClearHistory = () => {
    clearInterviewHistory();
    setClearDialogOpen(false);
    addToast({
      type: 'success',
      title: 'Interview history cleared',
      description: 'All completed sessions and active drafts were removed.',
    });
  };

  const handleResetAll = () => {
    resetApplicationData();
    setResetDialogOpen(false);
    addToast({
      type: 'info',
      title: 'Application reset',
      description: 'Profile, settings, bookmarks, and history were restored to defaults.',
    });
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Preferences */}
      <Card padding="lg">
        <div className="mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
          <Sliders className="h-4 w-4 text-indigo-600" />
          <h2 className="text-sm font-semibold text-navy-900">Workspace Preferences</h2>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <label className="flex items-center justify-between gap-4 rounded-lg border border-slate-200/80 p-3.5">
            <div>
              <p className="text-xs font-semibold text-navy-900">Show Interview Timer</p>
              <p className="text-[11px] text-slate-500">
                Display elapsed session duration during interview practice
              </p>
            </div>
            <input
              type="checkbox"
              checked={prefs.showTimer}
              onChange={(e) => setPrefs({ ...prefs, showTimer: e.target.checked })}
              className="h-4 w-4 rounded accent-indigo-600"
            />
          </label>

          <label className="flex items-center justify-between gap-4 rounded-lg border border-slate-200/80 p-3.5">
            <div>
              <p className="text-xs font-semibold text-navy-900">
                Show Suggested Improved Answer
              </p>
              <p className="text-[11px] text-slate-500">
                Reveal a reference explanation below your rule-based evaluation card
              </p>
            </div>
            <input
              type="checkbox"
              checked={prefs.showSuggestedAnswer}
              onChange={(e) => setPrefs({ ...prefs, showSuggestedAnswer: e.target.checked })}
              className="h-4 w-4 rounded accent-indigo-600"
            />
          </label>

          <div className="rounded-lg border border-slate-200/80 p-3.5">
            <p className="text-xs font-semibold text-navy-900">Sidebar Accent Color</p>
            <p className="mb-2.5 text-[11px] text-slate-500">
              Choose the active indicator accent across navigation
            </p>
            <div className="flex gap-2.5">
              {(['indigo', 'blue', 'violet'] as const).map((theme) => (
                <button
                  key={theme}
                  type="button"
                  onClick={() => setPrefs({ ...prefs, accentTheme: theme })}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium capitalize transition ${
                    prefs.accentTheme === theme
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {theme}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-end border-t border-slate-100 pt-4">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-indigo-700"
            >
              <Save className="h-3.5 w-3.5" />
              Save Preferences
            </button>
          </div>
        </form>
      </Card>

      {/* Data Management */}
      <Card className="space-y-4 border-rose-200/80">
        <div>
          <h3 className="text-sm font-semibold text-navy-900">LocalStorage Data Management</h3>
          <p className="text-xs text-slate-500">
            All sessions, answers, and profile settings are stored privately in your browser.
          </p>
        </div>

        <div className="flex flex-col justify-between gap-3 rounded-lg border border-slate-200 p-3.5 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold text-navy-900">Clear Interview History</p>
            <p className="text-[11px] text-slate-500">
              Delete all {state.sessions.length} saved sessions while keeping your profile and bookmarks
            </p>
          </div>
          <button
            type="button"
            onClick={() => setClearDialogOpen(true)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear History
          </button>
        </div>

        <div className="flex flex-col justify-between gap-3 rounded-lg border border-rose-200 bg-rose-50/30 p-3.5 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold text-rose-900">Reset Application Data</p>
            <p className="text-[11px] text-rose-700/80">
              Remove all LocalStorage data including profile, preferences, bookmarks, and sessions
            </p>
          </div>
          <button
            type="button"
            onClick={() => setResetDialogOpen(true)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-2 text-xs font-semibold text-white hover:bg-rose-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset All Data
          </button>
        </div>
      </Card>

      <ConfirmDialog
        open={clearDialogOpen}
        title="Clear all interview history?"
        description="This permanently deletes all saved interview sessions and active drafts from LocalStorage."
        confirmLabel="Clear History"
        destructive
        onConfirm={handleClearHistory}
        onCancel={() => setClearDialogOpen(false)}
      />

      <ConfirmDialog
        open={resetDialogOpen}
        title="Reset all application data?"
        description="This resets your profile, preferences, bookmarks, and interview history back to a brand-new state."
        confirmLabel="Reset Everything"
        destructive
        onConfirm={handleResetAll}
        onCancel={() => setResetDialogOpen(false)}
      />
    </div>
  );
};
