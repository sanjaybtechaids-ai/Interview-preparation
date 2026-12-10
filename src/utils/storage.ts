import { AppStorageState, UserPreferences, UserProfile } from '../types';

const STORAGE_KEY = 'ai_interview_assistant_state_v1';

export const DEFAULT_PROFILE: UserProfile = {
  displayName: 'Alex Morgan',
  headline: 'Software & Data Candidate',
  targetRole: 'Full Stack Developer',
  bio: 'Preparing for technical interviews through structured practice and concept reviews.',
};

export const DEFAULT_PREFERENCES: UserPreferences = {
  showTimer: true,
  showSuggestedAnswer: true,
  compactDensity: false,
  accentTheme: 'indigo',
};

export function createDefaultState(): AppStorageState {
  return {
    version: 1,
    profile: { ...DEFAULT_PROFILE },
    preferences: { ...DEFAULT_PREFERENCES },
    sessions: [],
    bookmarkedQuestionIds: [],
    activeDraft: null,
  };
}

export function loadAppState(): AppStorageState {
  const defaults = createDefaultState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<AppStorageState>;
    if (!parsed || typeof parsed !== 'object') return defaults;

    return {
      version: 1,
      profile: {
        ...DEFAULT_PROFILE,
        ...(parsed.profile && typeof parsed.profile === 'object' ? parsed.profile : {}),
      },
      preferences: {
        ...DEFAULT_PREFERENCES,
        ...(parsed.preferences && typeof parsed.preferences === 'object'
          ? parsed.preferences
          : {}),
      },
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
      bookmarkedQuestionIds: Array.isArray(parsed.bookmarkedQuestionIds)
        ? parsed.bookmarkedQuestionIds
        : [],
      activeDraft: parsed.activeDraft ?? null,
    };
  } catch {
    return defaults;
  }
}

export function saveAppState(state: AppStorageState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode errors safely
  }
}

export function clearAllAppStorage(): AppStorageState {
  const fresh = createDefaultState();
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore safely
  }
  return fresh;
}
