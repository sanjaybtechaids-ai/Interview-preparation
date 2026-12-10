import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sidebar } from './Sidebar';
import { TopNav } from './TopNav';
import { ToastContainer } from '../common/ToastContainer';

const ROUTE_META: Record<string, { title: string; subtitle: string }> = {
  '/': {
    title: 'Dashboard',
    subtitle: 'Overview of your interview readiness, practice streak, and recent sessions',
  },
  '/interview': {
    title: 'Start Interview',
    subtitle: 'Configure a practice session and receive transparent rule-based feedback',
  },
  '/questions': {
    title: 'Question Bank',
    subtitle: 'Searchable library of technical, programming, data, and HR questions',
  },
  '/performance': {
    title: 'My Performance',
    subtitle: 'Score progression, category strengths, and topic improvement insights',
  },
  '/history': {
    title: 'Interview History',
    subtitle: 'Review past practice sessions, inspect reports, or manage saved records',
  },
  '/profile': {
    title: 'Profile',
    subtitle: 'Manage your display name, target job role, and preparation bio',
  },
  '/settings': {
    title: 'Settings',
    subtitle: 'Workspace preferences, timer visibility, and LocalStorage data management',
  },
};

export const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const meta = location.pathname.startsWith('/results')
    ? {
        title: 'Interview Results',
        subtitle: 'Question-by-question evaluation breakdown and recommended topics',
      }
    : ROUTE_META[location.pathname] || {
        title: 'AI Interview Preparation Assistant',
        subtitle: 'Structured technical interview practice workspace',
      };

  return (
    <div className="flex min-h-screen bg-[#f8fafc] text-slate-900">
      <Sidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((c) => !c)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopNav
          title={meta.title}
          subtitle={meta.subtitle}
          onOpenMobileMenu={() => setMobileOpen(true)}
        />

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
          >
            {children}
          </motion.div>
        </main>
      </div>

      <ToastContainer />
    </div>
  );
};
