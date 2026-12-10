import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  ActiveInterviewDraft,
  AppStorageState,
  InterviewSession,
  UserPreferences,
  UserProfile,
} from '../types';
import {
  clearAllAppStorage,
  loadAppState,
  saveAppState,
} from '../utils/storage';

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  description?: string;
}

interface AppContextValue {
  state: AppStorageState;
  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
  updateProfile: (profile: UserProfile) => void;
  updatePreferences: (preferences: UserPreferences) => void;
  setActiveDraft: (draft: ActiveInterviewDraft | null) => void;
  saveCompletedSession: (session: InterviewSession) => void;
  deleteSession: (sessionId: string) => void;
  toggleBookmark: (questionId: string) => boolean;
  clearInterviewHistory: () => void;
  resetApplicationData: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppStorageState>(() => loadAppState());
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    saveAppState(state);
  }, [state]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (toast: Omit<ToastMessage, 'id'>) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { ...toast, id }]);
      setTimeout(() => {
        dismissToast(id);
      }, 3800);
    },
    [dismissToast]
  );

  const updateProfile = useCallback((profile: UserProfile) => {
    setState((prev) => ({ ...prev, profile }));
  }, []);

  const updatePreferences = useCallback((preferences: UserPreferences) => {
    setState((prev) => ({ ...prev, preferences }));
  }, []);

  const setActiveDraft = useCallback((activeDraft: ActiveInterviewDraft | null) => {
    setState((prev) => ({ ...prev, activeDraft }));
  }, []);

  const saveCompletedSession = useCallback((session: InterviewSession) => {
    setState((prev) => ({
      ...prev,
      sessions: [session, ...prev.sessions],
      activeDraft: null,
    }));
  }, []);

  const deleteSession = useCallback((sessionId: string) => {
    setState((prev) => ({
      ...prev,
      sessions: prev.sessions.filter((s) => s.id !== sessionId),
    }));
  }, []);

  const toggleBookmark = useCallback(
    (questionId: string): boolean => {
      let nextBookmarked = false;
      setState((prev) => {
        const exists = prev.bookmarkedQuestionIds.includes(questionId);
        nextBookmarked = !exists;
        return {
          ...prev,
          bookmarkedQuestionIds: exists
            ? prev.bookmarkedQuestionIds.filter((id) => id !== questionId)
            : [...prev.bookmarkedQuestionIds, questionId],
        };
      });
      return nextBookmarked;
    },
    []
  );

  const clearInterviewHistory = useCallback(() => {
    setState((prev) => ({
      ...prev,
      sessions: [],
      activeDraft: null,
    }));
  }, []);

  const resetApplicationData = useCallback(() => {
    const fresh = clearAllAppStorage();
    setState(fresh);
  }, []);

  return (
    <AppContext.Provider
      value={{
        state,
        toasts,
        addToast,
        dismissToast,
        updateProfile,
        updatePreferences,
        setActiveDraft,
        saveCompletedSession,
        deleteSession,
        toggleBookmark,
        clearInterviewHistory,
        resetApplicationData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used inside AppProvider');
  return ctx;
}
