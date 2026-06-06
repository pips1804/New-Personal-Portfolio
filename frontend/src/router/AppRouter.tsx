import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { HelmetProvider } from 'react-helmet-async';

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Spinner } from '@/components/ui/Spinner';
import { ToastHost } from '@/components/ui/Toast';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import { AppBootstrap } from '@/components/layout/AppBootstrap';
import { ProtectedRoute } from '@/router/ProtectedRoute';
import { useAuthStore } from '@/store/authStore';

const Home = lazy(() => import('@/pages/Home'));
const Projects = lazy(() => import('@/pages/Projects'));
const TechStack = lazy(() => import('@/pages/TechStack'));
const Gallery = lazy(() => import('@/pages/Gallery'));
const NotFound = lazy(() => import('@/pages/NotFound'));

const AdminLogin = lazy(() => import('@/pages/admin/AdminLogin'));
const AdminDashboard = lazy(() => import('@/pages/admin/AdminDashboard'));
const AdminProjects = lazy(() => import('@/pages/admin/AdminProjects'));
const AdminTechStack = lazy(() => import('@/pages/admin/AdminTechStack'));
const AdminExperiences = lazy(() => import('@/pages/admin/AdminExperiences'));
const AdminGallery = lazy(() => import('@/pages/admin/AdminGallery'));
const AdminSettings = lazy(() => import('@/pages/admin/AdminSettings'));

const PageFallback = () => (
  <div className="min-h-screen flex items-center justify-center">
    <Spinner size="lg" />
  </div>
);

const PublicLayout = ({ children }: { children: React.ReactNode }) => (
  <>
    <Navbar />
    <main id="main">{children}</main>
    <Footer />
  </>
);

const ScrollManager = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);
  return null;
};

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        {/* Public routes */}
        <Route
          path="/"
          element={
            <PublicLayout>
              <Suspense fallback={<PageFallback />}>
                <Home />
              </Suspense>
            </PublicLayout>
          }
        />
        <Route
          path="/projects"
          element={
            <PublicLayout>
              <Suspense fallback={<PageFallback />}>
                <Projects />
              </Suspense>
            </PublicLayout>
          }
        />
        <Route
          path="/tech-stack"
          element={
            <PublicLayout>
              <Suspense fallback={<PageFallback />}>
                <TechStack />
              </Suspense>
            </PublicLayout>
          }
        />
        <Route
          path="/gallery"
          element={
            <PublicLayout>
              <Suspense fallback={<PageFallback />}>
                <Gallery />
              </Suspense>
            </PublicLayout>
          }
        />

        {/* Admin */}
        <Route
          path="/admin/login"
          element={
            <Suspense fallback={<PageFallback />}>
              <AdminLogin />
            </Suspense>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <Suspense fallback={<PageFallback />}>
                <AdminDashboard />
              </Suspense>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/projects"
          element={
            <ProtectedRoute>
              <Suspense fallback={<PageFallback />}>
                <AdminProjects />
              </Suspense>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/tech"
          element={
            <ProtectedRoute>
              <Suspense fallback={<PageFallback />}>
                <AdminTechStack />
              </Suspense>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/experiences"
          element={
            <ProtectedRoute>
              <Suspense fallback={<PageFallback />}>
                <AdminExperiences />
              </Suspense>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/gallery"
          element={
            <ProtectedRoute>
              <Suspense fallback={<PageFallback />}>
                <AdminGallery />
              </Suspense>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/settings"
          element={
            <ProtectedRoute>
              <Suspense fallback={<PageFallback />}>
                <AdminSettings />
              </Suspense>
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={
            <PublicLayout>
              <Suspense fallback={<PageFallback />}>
                <NotFound />
              </Suspense>
            </PublicLayout>
          }
        />
      </Routes>
    </AnimatePresence>
  );
};

export const AppRouter = () => {
  const init = useAuthStore((s) => s.init);

  useEffect(() => {
    void init();
  }, [init]);

  return (
    <ErrorBoundary>
      <HelmetProvider>
        <BrowserRouter>
          <ScrollManager />
          <AppBootstrap>
            <AnimatedRoutes />
          </AppBootstrap>
          <ToastHost />
        </BrowserRouter>
      </HelmetProvider>
    </ErrorBoundary>
  );
};
