import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, PlayCircle, Search } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

interface TopNavProps {
  title: string;
  subtitle?: string;
  onOpenMobileMenu: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  title,
  subtitle,
  onOpenMobileMenu,
}) => {
  const navigate = useNavigate();
  const { state } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    if (!trimmed) return;
    navigate(`/questions?search=${encodeURIComponent(trimmed)}`);
  };

  const initials = (state.profile.displayName || 'AM')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-slate-200/90 bg-white/90 px-4 backdrop-blur-sm sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="inline-flex rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-4 w-4" />
        </button>
        <div className="min-w-0">
          <h1 className="truncate text-base font-semibold tracking-tight text-navy-900 sm:text-lg">
            {title}
          </h1>
          {subtitle && (
            <p className="hidden truncate text-xs text-slate-500 sm:block">{subtitle}</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        <form onSubmit={handleSearch} className="relative hidden md:block">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search question bank..."
            aria-label="Search question bank"
            className="h-9 w-52 rounded-lg border border-slate-200 bg-slate-50/70 pl-8 pr-3 text-xs text-slate-800 placeholder:text-slate-400 transition focus:w-64 focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100"
          />
        </form>

        {state.activeDraft && (
          <button
            type="button"
            onClick={() => navigate('/interview')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-xs font-medium text-amber-800 hover:bg-amber-100"
          >
            <PlayCircle className="h-3.5 w-3.5" />
            Resume Draft
          </button>
        )}

        <button
          type="button"
          onClick={() => navigate('/profile')}
          className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-navy-900 hover:bg-slate-50"
          aria-label="Open profile"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-indigo-600 text-[11px] font-semibold text-white">
            {initials}
          </span>
          <span className="hidden max-w-[110px] truncate sm:inline">
            {state.profile.displayName}
          </span>
        </button>
      </div>
    </header>
  );
};
