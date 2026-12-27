import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Activity,
  BarChart3,
  BookOpen,
  Code2,
  GitBranch,
  History,
  Info,
  Keyboard,
  Layers,
  LayoutDashboard,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Settings,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { Logo } from '../common/Logo';
import { ThemeToggle } from '../common/ThemeToggle';

interface DashboardLayoutProps {
  children: React.ReactNode;
  onOpenSearch: () => void;
}

interface NavGroup {
  label: string;
  items: { label: string; to: string; icon: React.ComponentType<{ className?: string }> }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Overview',
    items: [
      { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
      { label: 'Recent Sessions', to: '/sessions', icon: History },
      { label: 'My Progress', to: '/progress', icon: Trophy },
      { label: 'Daily Challenge', to: '/challenges', icon: Target },
    ],
  },
  {
    label: 'Algorithm Lab',
    items: [
      { label: 'Sorting Algorithms', to: '/sorting', icon: BarChart3 },
      { label: 'Searching Algorithms', to: '/searching', icon: Search },
      { label: 'Recursion Explorer', to: '/recursion', icon: GitBranch },
    ],
  },
  {
    label: 'Data Structures',
    items: [
      { label: 'Arrays', to: '/data-structures?ds=array', icon: Layers },
      { label: 'Linked Lists', to: '/data-structures?ds=linkedList', icon: Activity },
      { label: 'Stacks', to: '/data-structures?ds=stack', icon: BookOpen },
      { label: 'Queues', to: '/data-structures?ds=queue', icon: TrendingUp },
      { label: 'Trees', to: '/data-structures?ds=tree', icon: Sparkles },
    ],
  },
  {
    label: 'Tools',
    items: [
      { label: 'Code Playground', to: '/playground', icon: Code2 },
      { label: 'Complexity Analyzer', to: '/complexity', icon: TrendingUp },
      { label: 'Compare Algorithms', to: '/compare', icon: BarChart3 },
    ],
  },
  {
    label: 'Settings',
    items: [
      { label: 'Preferences', to: '/preferences', icon: Settings },
      { label: 'Keyboard Shortcuts', to: '/preferences#shortcuts', icon: Keyboard },
      { label: 'About TRACEFLOW', to: '/about', icon: Info },
    ],
  },
];

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, onOpenSearch }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isActive = (to: string) => {
    const [path, query] = to.split('?');
    if (query) {
      return location.pathname === path && location.search === `?${query}`;
    }
    return location.pathname === path && (path !== '/data-structures' || !location.search);
  };

  const sidebarContent = (onItemClick?: () => void) => (
    <div className="flex flex-col h-full">
      <div className="h-16 px-4 flex items-center justify-between border-b border-[var(--border-subtle)] shrink-0">
        <Link to="/" onClick={onItemClick} className="min-w-0">
          <Logo compact={collapsed} />
        </Link>
        <button
          type="button"
          onClick={() => setCollapsed((v) => !v)}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="hidden lg:inline-flex items-center justify-center w-8 h-8 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] transition-colors cursor-pointer shrink-0"
        >
          {collapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            {!collapsed && (
              <p className="px-2.5 mb-1.5 text-[11px] font-medium text-[var(--text-muted)]">
                {group.label}
              </p>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.to);
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={onItemClick}
                    title={collapsed ? item.label : undefined}
                    className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-violet-600/15 text-violet-700 dark:text-violet-300 font-medium'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-violet-500' : ''}`} />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col border-r border-[var(--border-subtle)] bg-[var(--bg-secondary)] sticky top-0 h-screen transition-all duration-200 shrink-0 ${
          collapsed ? 'w-[68px]' : 'w-64'
        }`}
      >
        {sidebarContent()}
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-64 max-w-[82vw] h-full bg-[var(--bg-secondary)] border-r border-[var(--border-subtle)]"
            >
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close sidebar"
                className="absolute top-4 right-3 p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              {sidebarContent(() => setMobileOpen(false))}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 px-4 sm:px-6 flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] glass-panel">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-primary)] cursor-pointer shrink-0"
            >
              <Menu className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenSearch}
              className="flex items-center gap-2.5 h-9 px-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors w-44 sm:w-72 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate flex-1 text-left">Search algorithms...</span>
              <kbd className="hidden sm:inline font-mono text-[10px] px-1.5 py-0.5 rounded bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                Ctrl K
              </kbd>
            </button>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/"
              className="hidden sm:inline-flex items-center px-3 h-9 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap"
            >
              Landing
            </Link>
            <ThemeToggle />
          </div>
        </header>

        <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
};
