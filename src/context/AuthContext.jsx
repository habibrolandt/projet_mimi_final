import { createContext, useContext, useEffect, useState } from 'react';
import { supabase, getSubscription } from '../lib/supabase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Session initiale
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) loadSubscription(session.user.id);
      else setLoading(false);
    });

    // Écoute les changements auth (login, logout, refresh)
    const { data: { subscription: authSub } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) loadSubscription(session.user.id);
      else { setSubscription(null); setLoading(false); }
    });

    return () => authSub.unsubscribe();
  }, []);

  async function loadSubscription(userId) {
    const { data } = await getSubscription(userId);
    setSubscription(data);
    setLoading(false);
  }

  // Vérifie si l'abonnement est actif et non expiré
  const isSubscribed = (() => {
    if (!subscription) return false;
    if (subscription.status !== 'active') return false;
    if (!subscription.expires_at) return false;
    return new Date(subscription.expires_at) > new Date();
  })();

  // Admin = email de Coach Mimi (défini dans les User metadata Supabase)
  const isAdmin = user?.user_metadata?.role === 'admin';

  return (
    <AuthContext.Provider value={{ user, subscription, isSubscribed, isAdmin, loading, refreshSubscription: () => user && loadSubscription(user.id) }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}