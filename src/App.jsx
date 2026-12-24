import React, { Suspense, lazy } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import MainPage from './pages/main/MainPage';

const LearnPage = lazy(() => import('./pages/learn/LearnPage'));
const LearnDetailPage = lazy(() => import('./pages/learn/LearnDetailPage'));
const CollectionPage = lazy(() => import('./pages/collection/CollectionPage'));
const PortfolioPage = lazy(() => import('./pages/portfolio/PortfolioPage'));

function App() {
  return (
    <ErrorBoundary>
      <HashRouter>
        <Suspense fallback={<div className="min-h-screen bg-[#FFF8F0] flex items-center justify-center text-[#8B7E74]">로딩 중...</div>}>
          <Routes>
            <Route path="/" element={<MainPage />} />
            <Route path="/learn" element={<LearnPage />} />
            <Route path="/learn/:id" element={<LearnDetailPage />} />
            <Route path="/menu/:name" element={<CollectionPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </HashRouter>
    </ErrorBoundary>
  );
}

export default App;
