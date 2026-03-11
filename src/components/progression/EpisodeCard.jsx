import { TAG_COLORS } from '../../data/episodes';

export default function EpisodeCard({ episode, isActive, onClick }) {
  const tc = TAG_COLORS[episode.pilier] || { bg: '#F3EBF8', fg: '#6B2D8B' };

  return (
    <div
      onClick={() => onClick(episode.id)}
      style={{
        background: 'white',
        borderRadius: 16,
        overflow: 'hidden',
        cursor: 'pointer',
        border: `2px solid ${isActive ? '#FFD700' : 'transparent'}`,
        boxShadow: isActive
          ? '0 0 0 3px rgba(255,215,0,.3)'
          : '0 2px 12px rgba(107,45,139,.06)',
        transition: 'all .25s',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-4px) scale(1.02)';
        if (!isActive) e.currentTarget.style.borderColor = '#6B2D8B';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = '';
        if (!isActive) e.currentTarget.style.borderColor = 'transparent';
      }}
    >
      {/* Thumbnail */}
      <div style={{ aspectRatio: '16/9', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(135deg,${episode.c1},${episode.c2})` }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'repeating-linear-gradient(45deg,transparent,transparent 15px,rgba(255,255,255,.04) 15px,rgba(255,255,255,.04) 30px)',
        }} />
        <div style={{ position: 'relative', zIndex: 2, fontSize: '2.5rem', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,.3))' }}>
          {episode.chars}
        </div>
        <div style={{
          position: 'absolute', bottom: 6, right: 8, zIndex: 3,
          background: 'rgba(0,0,0,.75)', color: 'white',
          fontSize: '.7rem', fontWeight: 800, padding: '2px 7px', borderRadius: 4,
        }}>⏱ 30 min</div>
        {/* Play hover overlay */}
        <div style={{
          position: 'absolute', inset: 0, background: 'rgba(0,0,0,.25)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          opacity: isActive ? 1 : 0, transition: 'opacity .2s', zIndex: 4,
        }}>
          <div style={{
            width: 44, height: 44, background: 'white', borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem',
          }}>▶️</div>
        </div>
      </div>

      {/* Watch progress bar */}
      <div style={{ height: 3, background: 'rgba(107,45,139,.1)' }}>
        <div style={{ height: '100%', background: '#6B2D8B', borderRadius: 3, width: isActive ? '30%' : '0%' }} />
      </div>

      {/* Info */}
      <div style={{ padding: '.75rem' }}>
        <div style={{ fontSize: '.68rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '.8px', color: '#9370B0', marginBottom: 3 }}>
          {episode.num} • {episode.month}
        </div>
        <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: '.95rem', fontWeight: 800, color: '#1A0A2E', lineHeight: 1.2, marginBottom: 4 }}>
          {episode.title}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          <span style={{
            fontSize: '.68rem', fontWeight: 800, padding: '2px 8px', borderRadius: 50,
            textTransform: 'uppercase', letterSpacing: '.3px',
            background: tc.bg, color: tc.fg,
          }}>{episode.tag}</span>
          <span style={{ fontSize: '.72rem', color: '#9370B0', fontWeight: 700 }}>
            {episode.age === 'all' ? '🌍 3–10 ans' : episode.age === '3-6' ? '🐣 3–6 ans' : '🦁 6–10 ans'}
          </span>
          {episode.isNew && (
            <span style={{
              background: '#FF6B35', color: 'white', fontSize: '.65rem', fontWeight: 900,
              padding: '1px 7px', borderRadius: 50, textTransform: 'uppercase', letterSpacing: '.5px', marginLeft: 'auto',
            }}>Nouveau</span>
          )}
        </div>
      </div>
    </div>
  );
}