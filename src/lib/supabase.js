import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ─── HELPERS AUTH ───────────────────────────────────────────────

export async function signUp(email, password, fullName) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName } },
  });
  return { data, error };
}

export async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  return { data, error };
}

export async function signOut() {
  return await supabase.auth.signOut();
}

export async function getSession() {
  const { data } = await supabase.auth.getSession();
  return data.session;
}

// ─── HELPERS ABONNEMENTS ─────────────────────────────────────────

export async function getSubscription(userId) {
  const { data, error } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('user_id', userId)
    .single();
  return { data, error };
}

export async function getAllUsers() {
  const { data, error } = await supabase
    .from('subscriptions')
    .select('*, profiles(full_name, email)')
    .order('created_at', { ascending: false });
  return { data, error };
}

export async function activateSubscription(userId, plan, durationMonths) {
  const now = new Date();
  const expiresAt = new Date(now);
  expiresAt.setMonth(expiresAt.getMonth() + durationMonths);

  const { data, error } = await supabase
    .from('subscriptions')
    .upsert({
      user_id: userId,
      plan,
      status: 'active',
      started_at: now.toISOString(),
      expires_at: expiresAt.toISOString(),
      payment_method: 'especes',
      updated_at: now.toISOString(),
    }, { onConflict: 'user_id' });

  return { data, error };
}

export async function deactivateSubscription(userId) {
  const { data, error } = await supabase
    .from('subscriptions')
    .update({ status: 'inactive', updated_at: new Date().toISOString() })
    .eq('user_id', userId);
  return { data, error };
}

// ─── VIDÉOS PROTÉGÉES ────────────────────────────────────────────

export async function getSignedVideoUrl(filePath) {
  // filePath ex: 'episodes/ep01.mp4'
  const { data, error } = await supabase
    .storage
    .from('videos') // nom du bucket privé dans Supabase
    .createSignedUrl(filePath, 3600); // URL valide 1h
  return { url: data?.signedUrl, error };
}