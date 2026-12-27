import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { Logo } from '../common/Logo';
import { ThemeToggle } from '../common/ThemeToggle';

interface LandingNavbarProps {
  onOpenSearch: () => void;
}

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Explore', to: '/#explore' },
  { label: 'Algorithms', to: '/sorting' },
  { label: 'Data Structures', to: '/data-structures' },
  { label: 'Playground', to: '/playground' },
  { label: 'About', to: '/about' },
];

export const LandingNavbar: React.FC<LandingNavbarProps> = ({ onOpenSearch }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'glass-panel border-b border-[var(--border-subtle)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
        <Link to="/" className="shrink-0" aria-label="TRACEFLOW Home">
          <Logo />
        </Link>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[var(--text-secondary)]">
          {NAV_LINKS.map((item) =>
            item.to.includes('#') ? (
              <a
                key={item.label}
                href={item.to.replace('/', '')}
                className="hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.to}
                className="hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Open search"
            title="Search (Ctrl+K)"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)]/80 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer shrink-0"
          >
            <Search className="w-4 h-4" />
          </button>
          <ThemeToggle />
          <Link
            to="/dashboard"
            className="hidden sm:inline-flex items-center justify-center px-4 h-9 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0"
          >
            Start Exploring
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-primary)] cursor-pointer shrink-0"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16 }}
            className="lg:hidden border-b border-[var(--border-subtle)] bg-[var(--bg-panel)] px-4 py-4 space-y-2"
          >
            {NAV_LINKS.map((item) =>
              item.to.includes('#') ? (
                <a
                  key={item.label}
                  href={item.to.replace('/', '')}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2 rounded-lg text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2 rounded-lg text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]"
                >
                  {item.label}
                </Link>
              )
            )}
            <Link
              to="/dashboard"
              onClick={() => setMobileOpen(false)}
              className="block text-center mt-2 px-4 py-2.5 rounded-lg bg-violet-600 text-white text-sm font-medium"
            >
              Start Exploring
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
