import { useState } from 'react';
import { signIn, signUp } from '../lib/supabase';

export default function AuthPage({ defaultMode = 'login', onSuccess, onBack }) {
  const [mode, setMode] = useState(defaultMode); // 'login' | 'signup'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function handleSubmit() {
    setError(''); setSuccess(''); setLoading(true);
    if (!email || !password) { setError('Remplis tous les champs.'); setLoading(false); return; }
    if (mode === 'signup' && !fullName) { setError('Entre ton prénom.'); setLoading(false); return; }
    if (password.length < 6) { setError('Le mot de passe doit faire au moins 6 caractères.'); setLoading(false); return; }

    if (mode === 'login') {
      const { data, error: err } = await signIn(email, password);
      if (err) { setError(fr(err.message)); }
      else { onSuccess?.(data.user); }
    } else {
      const { error: err } = await signUp(email, password, fullName);
      if (err) { setError(fr(err.message)); }
      else {
        setSuccess('✅ Compte créé ! Vérifie ton email pour confirmer, puis connecte-toi.');
        setMode('login');
      }
    }
    setLoading(false);
  }

  function fr(msg) {
    if (msg.includes('Invalid login')) return 'Email ou mot de passe incorrect.';
    if (msg.includes('already registered')) return 'Cet email est déjà utilisé. Connecte-toi.';
    if (msg.includes('Email not confirmed')) return 'Confirme ton email avant de te connecter.';
    return msg;
  }

  const inputStyle = {
    width: '100%', padding: '13px 16px', borderRadius: 12,
    border: '2px solid #E8D5F5', fontSize: '1rem',
    fontFamily: "'Nunito', sans-serif", fontWeight: 600,
    outline: 'none', transition: 'border-color .2s',
    background: 'white', color: '#1A0A2E',
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg,#1A0A2E 0%,#3D1260 50%,#6B2D8B 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '2rem 1rem', fontFamily: "'Nunito', sans-serif",
      position: 'relative',
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800;900&family=Nunito:wght@400;600;700;800;900&display=swap');
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        * { box-sizing: border-box; }
      `}</style>

      {/* Back button */}
      <button onClick={onBack} style={{
        position: 'absolute', top: 24, left: 24,
        background: 'rgba(255,255,255,.1)', border: '1px solid rgba(255,255,255,.2)',
        color: 'white', borderRadius: 50, padding: '8px 18px',
        fontSize: '.85rem', fontWeight: 700, cursor: 'pointer',
        fontFamily: "'Nunito', sans-serif",
      }}>← Retour</button>

      <div style={{ width: '100%', maxWidth: 420 }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ fontSize: '3rem', animation: 'float 3s ease-in-out infinite' }}>👩🏾‍🏫🏆</div>
          <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: '1.6rem', fontWeight: 900, color: 'white', marginTop: 8 }}>
            Coach Mimi <span style={{ color: '#FFD700' }}>TV</span>
          </div>
        </div>

        {/* Card */}
        <div style={{ background: 'white', borderRadius: 24, padding: '2.5rem 2rem', boxShadow: '0 32px 80px rgba(0,0,0,.5)' }}>
          {/* Tabs */}
          <div style={{ display: 'flex', background: '#F3EBF8', borderRadius: 12, padding: 4, marginBottom: '2rem' }}>
            {['login', 'signup'].map(m => (
              <button key={m} onClick={() => { setMode(m); setError(''); setSuccess(''); }} style={{
                flex: 1, padding: '10px', borderRadius: 10, border: 'none',
                background: mode === m ? '#6B2D8B' : 'transparent',
                color: mode === m ? 'white' : '#9370B0',
                fontFamily: "'Nunito', sans-serif", fontWeight: 800, fontSize: '.9rem',
                cursor: 'pointer', transition: 'all .2s',
              }}>
                {m === 'login' ? '🔑 Connexion' : '✨ Inscription'}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {mode === 'signup' && (
              <div>
                <label style={{ fontSize: '.82rem', fontWeight: 800, color: '#6B2D8B', display: 'block', marginBottom: 6 }}>Prénom & Nom</label>
                <input
                  type="text" placeholder="Ex: Marie Koné"
                  value={fullName} onChange={e => setFullName(e.target.value)}
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = '#6B2D8B'}
                  onBlur={e => e.target.style.borderColor = '#E8D5F5'}
                />
              </div>
            )}
            <div>
              <label style={{ fontSize: '.82rem', fontWeight: 800, color: '#6B2D8B', display: 'block', marginBottom: 6 }}>Email</label>
              <input
                type="email" placeholder="ton@email.com"
                value={email} onChange={e => setEmail(e.target.value)}
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = '#6B2D8B'}
                onBlur={e => e.target.style.borderColor = '#E8D5F5'}
                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
              />
            </div>
            <div>
              <label style={{ fontSize: '.82rem', fontWeight: 800, color: '#6B2D8B', display: 'block', marginBottom: 6 }}>Mot de passe</label>
              <input
                type="password" placeholder="••••••••"
                value={password} onChange={e => setPassword(e.target.value)}
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = '#6B2D8B'}
                onBlur={e => e.target.style.borderColor = '#E8D5F5'}
                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
              />
            </div>

            {error && (
              <div style={{ background: '#FEE2E2', border: '1px solid #FCA5A5', borderRadius: 10, padding: '10px 14px', color: '#DC2626', fontSize: '.85rem', fontWeight: 700 }}>
                ⚠️ {error}
              </div>
            )}
            {success && (
              <div style={{ background: '#D1FAE5', border: '1px solid #6EE7B7', borderRadius: 10, padding: '10px 14px', color: '#065F46', fontSize: '.85rem', fontWeight: 700 }}>
                {success}
              </div>
            )}

            <button onClick={handleSubmit} disabled={loading} style={{
              width: '100%', padding: '14px', borderRadius: 12, border: 'none',
              background: loading ? '#C4A8D8' : 'linear-gradient(135deg,#6B2D8B,#9B4DC0)',
              color: 'white', fontFamily: "'Baloo 2', cursive", fontSize: '1.05rem',
              fontWeight: 900, cursor: loading ? 'not-allowed' : 'pointer',
              boxShadow: loading ? 'none' : '0 6px 24px rgba(107,45,139,.4)',
              transition: 'all .2s', marginTop: 4,
            }}>
              {loading ? '⏳ Chargement...' : mode === 'login' ? '🔑 Me connecter' : '🚀 Créer mon compte'}
            </button>
          </div>

          {mode === 'signup' && (
            <div style={{
              marginTop: '1.5rem', background: '#FFF3E0',
              border: '1px solid #FFCC02', borderRadius: 12,
              padding: '12px 14px', fontSize: '.82rem', color: '#92400E', fontWeight: 700, lineHeight: 1.5,
            }}>
              💡 Après inscription, contacte <strong>Coach Mimi sur WhatsApp</strong> pour activer ton accès après paiement en espèces.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}