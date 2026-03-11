import { useState, useEffect } from 'react';

export default function EpisodeModal({ episode, onClose }) {
  const [ytLaunched, setYtLaunched] = useState(false);

  useEffect(() => {
    setYtLaunched(false);
  }, [episode?.id]);

  if (!episode) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,.85)',
        zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '1rem', backdropFilter: 'blur(8px)',
        animation: 'fadeIn .2s ease',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: 'white', borderRadius: 24, maxWidth: 700,
          width: '100%', overflow: 'hidden',
          boxShadow: '0 40px 100px rgba(0,0,0,.6)',
        }}
      >
        {/* Video area */}
        <div style={{ aspectRatio: '16/9', position: 'relative', background: '#000', borderRadius: '24px 24px 0 0', overflow: 'hidden' }}>
          {ytLaunched ? (
            <iframe
              src={`https://www.youtube.com/embed/${episode.ytId}?autoplay=1&rel=0&modestbranding=1`}
              style={{ width: '100%', height: '100%', border: 'none' }}
              allow="accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div
              onClick={() => setYtLaunched(true)}
              style={{
                position: 'absolute', inset: 0,
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
              }}
            >
              <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(135deg,${episode.c1},${episode.c2})` }} />
              <div style={{ position: 'relative', zIndex: 2, fontSize: '4rem', animation: 'charBounce 1s ease-in-out infinite alternate' }}>
                {episode.chars}
              </div>
              <div style={{
                position: 'relative', zIndex: 2, marginTop: '.5rem',
                width: 60, height: 60, background: 'white', borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.4rem', boxShadow: '0 4px 20px rgba(0,0,0,.4)',
                transition: 'transform .2s',
              }}>▶️</div>
            </div>
          )}
        </div>

        {/* Info */}
        <div style={{ padding: '1.5rem' }}>
          <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: '1.5rem', fontWeight: 900, marginBottom: 6, color: '#1A0A2E' }}>
            {episode.title}
          </div>
          <div style={{ color: '#9370B0', fontSize: '.9rem', lineHeight: 1.6, marginBottom: '1rem' }}>
            {episode.desc}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: '1.2rem' }}>
            {episode.exos.map((ex, i) => (
              <span key={i} style={{
                background: '#F3EBF8', color: '#6B2D8B',
                padding: '5px 12px', borderRadius: 50, fontSize: '.8rem', fontWeight: 800,
              }}>✓ {ex}</span>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              onClick={() => setYtLaunched(true)}
              style={{
                flex: 1, padding: 13, borderRadius: 50,
                fontFamily: "'Baloo 2', cursive", fontSize: '1rem', fontWeight: 800,
                cursor: 'pointer', border: '2px solid #6B2D8B',
                background: '#6B2D8B', color: 'white',
              }}
            >▶️ Lancer sur YouTube</button>
            <button
              onClick={onClose}
              style={{
                flex: 1, padding: 13, borderRadius: 50,
                fontFamily: "'Baloo 2', cursive", fontSize: '1rem', fontWeight: 800,
                cursor: 'pointer', border: '2px solid #E8D5F5',
                background: 'transparent', color: '#9370B0',
              }}
            >✕ Fermer</button>
          </div>
        </div>
      </div>
    </div>
  );
}