import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';

export default function Topbar({ onSearch, lang, onLangChange }) {
  const { user } = useAuth();

  async function handleLogout() {
    await supabase.auth.signOut();
    window.location.reload();
  }

  return (
    <header style={{
      background: 'linear-gradient(90deg,#1A0A2E,#3D1260)',
      height: 64,
      display: 'flex',
      alignItems: 'center',
      padding: '0 1.5rem',
      gap: '1rem',
      position: 'sticky',
      top: 0,
      zIndex: 200,
      boxShadow: '0 4px 20px rgba(0,0,0,.3)',
    }}>
      {/* Logo */}
      <a href="#" style={{
        fontFamily: "'Baloo 2', cursive",
        fontSize: '1.5rem',
        fontWeight: 900,
        color: 'white',
        textDecoration: 'none',
        whiteSpace: 'nowrap',
      }}>
        Coach Mimi <span style={{ color: '#FFD700' }}>TV</span> 🏆
      </a>

      {/* Search */}
      <div style={{ flex: 1, maxWidth: 400, margin: '0 auto', position: 'relative' }}>
        <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: '.85rem' }}>🔍</span>
        <input
          type="text"
          placeholder="Rechercher un épisode..."
          onChange={e => onSearch(e.target.value)}
          style={{
            width: '100%',
            padding: '10px 16px 10px 40px',
            borderRadius: 50,
            border: 'none',
            background: 'rgba(255,255,255,.1)',
            color: 'white',
            fontFamily: "'Nunito', sans-serif",
            fontSize: '.9rem',
            fontWeight: 600,
            outline: 'none',
          }}
        />
      </div>

      {/* Right */}
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginLeft: 'auto' }}>
        {/* Live badge */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          background: 'rgba(220,38,38,.2)', border: '1px solid rgba(220,38,38,.5)',
          color: '#FCA5A5', fontSize: '.75rem', fontWeight: 800,
          padding: '5px 12px', borderRadius: 50, textTransform: 'uppercase', letterSpacing: 1,
        }}>
          <span style={{
            width: 7, height: 7, background: '#EF4444', borderRadius: '50%',
            animation: 'blink 1.2s infinite', display: 'inline-block',
          }} />
          En direct
        </div>

        {/* Lang buttons */}
        {['fr', 'en'].map(l => (
          <button
            key={l}
            onClick={() => onLangChange(l)}
            style={{
              padding: '6px 14px', borderRadius: 50,
              border: '2px solid',
              borderColor: lang === l ? '#FFD700' : 'rgba(255,255,255,.25)',
              background: lang === l ? '#FFD700' : 'transparent',
              color: lang === l ? '#1A0A2E' : 'rgba(255,255,255,.8)',
              fontFamily: "'Nunito', sans-serif",
              fontSize: '.8rem', fontWeight: 800, cursor: 'pointer',
            }}
          >
            {l === 'fr' ? '🇫🇷 FR' : '🇬🇧 EN'}
          </button>
        ))}

        {/* User + logout */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, borderLeft: '1px solid rgba(255,255,255,.15)', paddingLeft: 12 }}>
          {/* Avatar */}
          <div style={{
            width: 34, height: 34, borderRadius: '50%',
            background: 'linear-gradient(135deg,#FFD700,#FF6B35)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 900, fontSize: '.9rem', color: '#1A0A2E', flexShrink: 0,
          }}>
            {user?.email?.[0]?.toUpperCase() || '?'}
          </div>

          {/* Email (caché sur petit écran) */}
          <span style={{
            color: 'rgba(255,255,255,.55)', fontSize: '.78rem',
            fontWeight: 600, maxWidth: 120,
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>
            {user?.email}
          </span>

          {/* Bouton déconnexion */}
          <button
            onClick={handleLogout}
            title="Se déconnecter"
            style={{
              padding: '6px 14px', borderRadius: 50,
              border: '1px solid rgba(255,255,255,.2)',
              background: 'rgba(255,255,255,.08)',
              color: 'rgba(255,255,255,.8)',
              fontFamily: "'Nunito', sans-serif",
              fontSize: '.78rem', fontWeight: 800,
              cursor: 'pointer', transition: 'all .2s',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,.3)'; e.currentTarget.style.borderColor = 'rgba(239,68,68,.5)'; e.currentTarget.style.color = '#FCA5A5'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,.08)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,.2)'; e.currentTarget.style.color = 'rgba(255,255,255,.8)'; }}
          >
            ⎋ Déconnexion
          </button>
        </div>
      </div>
    </header>
  );
}