import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { Loader2 } from 'lucide-react';

// Lazy load pages for better mobile performance
const Home = lazy(() => import('./pages/Home'));
const Search = lazy(() => import('./pages/Search'));
const Compare = lazy(() => import('./pages/Compare'));
const LibraryDetails = lazy(() => import('./pages/LibraryDetails'));
const Favorites = lazy(() => import('./pages/Favorites'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Loading fallback component
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[60vh] w-full">
    <div className="flex flex-col items-center gap-4 text-matrix-primary">
      <Loader2 size={40} className="animate-spin" />
      <p className="text-matrix-muted text-sm font-medium animate-pulse">Loading DevMatrix...</p>
    </div>
  </div>
);

function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="search" element={<Search />} />
            <Route path="compare" element={<Compare />} />
            <Route path="favorites" element={<Favorites />} />
            <Route path="library/:id" element={<LibraryDetails />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}

export default App;