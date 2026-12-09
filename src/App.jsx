import { lazy, Suspense } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import ScrollToTop from './components/ScrollToTop';

// Layout
import AppLayout from '@/components/layout/AppLayout';

// Auth pages (served at fixed URLs directly by the router in this standalone app)
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import ForgotPassword from '@/pages/ForgotPassword';
import ResetPassword from '@/pages/ResetPassword';

// Public, SEO-critical pages: kept in the main bundle so they paint
// immediately with no extra network round-trip.
import Home from '@/pages/Home';
import SearchPage from '@/pages/SearchPage';
import SpaceDetail from '@/pages/SpaceDetail';
import FAQ from '@/pages/FAQ';
import Privacy from '@/pages/Privacy';
import Terms from '@/pages/Terms';

// Everything below is behind auth or a secondary flow — lazy-loaded so
// their code (including recharts, only used by the host dashboard) isn't
// downloaded and parsed by every visitor who just lands on the homepage.
const Favorites = lazy(() => import('@/pages/Favorites'));
const Bookings = lazy(() => import('@/pages/Bookings'));
const BookingDetail = lazy(() => import('@/pages/BookingDetail'));
const Profile = lazy(() => import('@/pages/Profile'));
const HostDashboard = lazy(() => import('@/pages/host/HostDashboard'));
const CreateSpace = lazy(() => import('@/pages/host/CreateSpace'));
const EditSpace = lazy(() => import('@/pages/host/EditSpace'));
const AdminPanel = lazy(() => import('@/pages/admin/AdminPanel'));
const SpaceRequests = lazy(() => import('@/pages/SpaceRequests'));
const SpaceRequestNew = lazy(() => import('@/pages/SpaceRequestNew'));
const SpaceRequestDetail = lazy(() => import('@/pages/SpaceRequestDetail'));
const MyRequests = lazy(() => import('@/pages/MyRequests'));

function RouteFallback() {
  return (
    <div className="flex justify-center py-20">
      <div className="w-8 h-8 border-4 rounded-full animate-spin"
           style={{ borderColor: 'var(--brand-muted)', borderTopColor: 'var(--brand-primary)' }} />
    </div>
  );
}

const AuthenticatedApp = () => {
  const { isLoadingAuth } = useAuth();

  if (isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center" style={{ background: 'var(--brand-background)' }}>
        <div className="w-8 h-8 border-4 rounded-full animate-spin"
             style={{ borderColor: 'var(--brand-muted)', borderTopColor: 'var(--brand-primary)' }}></div>
      </div>
    );
  }

  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route element={<AppLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/space/:slug" element={<SpaceDetail />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/bookings/:id" element={<BookingDetail />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/host" element={<HostDashboard />} />
          <Route path="/host/spaces/new" element={<CreateSpace />} />
          <Route path="/host/spaces/:id/edit" element={<EditSpace />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/requests" element={<SpaceRequests />} />
          <Route path="/requests/new" element={<SpaceRequestNew />} />
          <Route path="/requests/:id" element={<SpaceRequestDetail />} />
          <Route path="/my-requests" element={<MyRequests />} />
        </Route>
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </Suspense>
  );
};


function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <ScrollToTop />
          <AuthenticatedApp />
          <Analytics />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App
