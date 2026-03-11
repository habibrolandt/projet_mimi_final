import { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import PaywallPage from './pages/PaywallPage';
import Home from './pages/Home';
import AdminDashboard from './components/admin/AdminDashboard';

// ─── Inner router (has access to AuthContext) ─────────────────────
function AppRouter() {
  const { user, isSubscribed, isAdmin, loading } = useAuth();
  const [page, setPage] = useState('landing'); // 'landing' | 'login' | 'signup'

  // Loading spinner
  if (loading) {
    return (
      <div style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'linear-gradient(135deg,#1A0A2E,#3D1260)',
        flexDirection: 'column', gap: '1.5rem',
        fontFamily: "'Nunito', sans-serif",
      }}>
        <div style={{ fontSize: '4rem', animation: 'float 1.5s ease-in-out infinite' }}>👩🏾‍🏫</div>
        <div style={{ color: 'rgba(255,255,255,.6)', fontWeight: 700, fontSize: '1rem' }}>Chargement...</div>
        <style>{`@keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }`}</style>
      </div>
    );
  }

  // 1. Pas connecté → Landing ou Auth
  if (!user) {
    if (page === 'login') return <AuthPage defaultMode="login" onSuccess={() => setPage('landing')} onBack={() => setPage('landing')} />;
    if (page === 'signup') return <AuthPage defaultMode="signup" onSuccess={() => setPage('landing')} onBack={() => setPage('landing')} />;
    return <LandingPage onLogin={() => setPage('login')} onSignup={() => setPage('signup')} />;
  }

  // 2. Connecté + Admin → Dashboard admin
  if (isAdmin) return <AdminDashboard />;

  // 3. Connecté + Abonnement actif → Plateforme vidéo
  if (isSubscribed) return <Home />;

  // 4. Connecté + Pas d'abonnement actif → Paywall
  return <PaywallPage />;
}

// ─── Root with Provider ──────────────────────────────────────────
export default function App() {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  );
}