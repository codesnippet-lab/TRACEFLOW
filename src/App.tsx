import React, { useEffect, useState } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from './hooks/useTheme';
import { ProgressProvider } from './hooks/useProgress';
import { SearchModal } from './components/common/SearchModal';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { Home } from './pages/Home';
import { Dashboard } from './pages/Dashboard';
import { RecentSessions } from './pages/RecentSessions';
import { MyProgress } from './pages/MyProgress';
import { SortingLab } from './pages/SortingLab';
import { SearchingLab } from './pages/SearchingLab';
import { RecursionLab } from './pages/RecursionLab';
import { DataStructuresLab } from './pages/DataStructuresLab';
import { Playground } from './pages/Playground';
import { ComplexityAnalyzer } from './pages/ComplexityAnalyzer';
import { CompareAlgorithms } from './pages/CompareAlgorithms';
import { ChallengesPage } from './pages/ChallengesPage';
import { PreferencesPage } from './pages/PreferencesPage';
import { AboutPage } from './pages/AboutPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function AppRoutes() {
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const openSearch = () => setSearchOpen(true);

  const wrap = (node: React.ReactNode) => (
    <DashboardLayout onOpenSearch={openSearch}>{node}</DashboardLayout>
  );

  return (
    <>
      <ScrollToTop />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <Routes>
        <Route path="/" element={<Home onOpenSearch={openSearch} />} />
        <Route path="/dashboard" element={wrap(<Dashboard />)} />
        <Route path="/sessions" element={wrap(<RecentSessions />)} />
        <Route path="/progress" element={wrap(<MyProgress />)} />
        <Route path="/sorting" element={wrap(<SortingLab />)} />
        <Route path="/searching" element={wrap(<SearchingLab />)} />
        <Route path="/recursion" element={wrap(<RecursionLab />)} />
        <Route path="/data-structures" element={wrap(<DataStructuresLab />)} />
        <Route path="/playground" element={wrap(<Playground />)} />
        <Route path="/complexity" element={wrap(<ComplexityAnalyzer />)} />
        <Route path="/compare" element={wrap(<CompareAlgorithms />)} />
        <Route path="/challenges" element={wrap(<ChallengesPage />)} />
        <Route path="/preferences" element={wrap(<PreferencesPage />)} />
        <Route path="/about" element={wrap(<AboutPage />)} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ProgressProvider>
        <HashRouter>
          <AppRoutes />
        </HashRouter>
      </ProgressProvider>
    </ThemeProvider>
  );
}
