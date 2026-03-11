import { useState, useEffect, useRef } from 'react';

// =============================================
// 🎬 AJOUTE TES VIDÉOS ICI
// Mets tes fichiers dans le dossier public/videos/
// Puis associe chaque ID d'épisode à son fichier :
// =============================================
const VIDEO_SOURCES = {
  // 1: '/videos/ep01.mp4',
  // 2: '/videos/ep02.mp4',
  // 3: '/videos/ep03.mp4',
  // ...ajoute autant que nécessaire
};

export default function VideoPlayer({ episode, onNext }) {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const controlsTimer = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [buffered, setBuffered] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [isFav, setIsFav] = useState(false);

  const hasVideo = !!VIDEO_SOURCES[episode?.id];

  // Reset when episode changes
  useEffect(() => {
    setIsPlaying(false);
    setProgress(0);
    setCurrentTime(0);
    setDuration(0);
    setShowControls(true);
    if (videoRef.current) videoRef.current.load();
  }, [episode?.id]);

  // Fullscreen listener
  useEffect(() => {
    const fn = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', fn);
    return () => document.removeEventListener('fullscreenchange', fn);
  }, []);

  function showCtrlsTemporarily() {
    setShowControls(true);
    clearTimeout(controlsTimer.current);
    controlsTimer.current = setTimeout(() => {
      if (isPlaying) setShowControls(false);
    }, 3000);
  }

  async function togglePlay() {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) { await v.play(); } else { v.pause(); setShowControls(true); }
  }

  function handleTimeUpdate() {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    setCurrentTime(v.currentTime);
    setDuration(v.duration);
    setProgress((v.currentTime / v.duration) * 100);
    if (v.buffered.length > 0)
      setBuffered((v.buffered.end(v.buffered.length - 1) / v.duration) * 100);
  }

  function handleSeek(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    if (videoRef.current?.duration) videoRef.current.currentTime = pct * videoRef.current.duration;
  }

  function changeVolume(e) {
    const v = parseFloat(e.target.value);
    setVolume(v); setIsMuted(v === 0);
    if (videoRef.current) { videoRef.current.volume = v; videoRef.current.muted = v === 0; }
  }

  function toggleMute() {
    if (!videoRef.current) return;
    const m = !isMuted;
    videoRef.current.muted = m; setIsMuted(m);
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) containerRef.current?.requestFullscreen();
    else document.exitFullscreen();
  }

  function skip(s) {
    if (videoRef.current) videoRef.current.currentTime = Math.max(0, Math.min(videoRef.current.duration, videoRef.current.currentTime + s));
  }

  function fmt(s) {
    if (!s || isNaN(s)) return '0:00';
    return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  }

  if (!episode) return null;

  return (
    <div style={{ background: 'linear-gradient(180deg,#0D0520 0%,#1A0A2E 100%)' }}>
      <div style={{ padding: '1.5rem 1.5rem 0' }}>

        {/* ─── VIDEO BOX ─── */}
        <div
          ref={containerRef}
          onMouseMove={showCtrlsTemporarily}
          onMouseLeave={() => isPlaying && setShowControls(false)}
          style={{
            width: '100%', aspectRatio: '16/9', background: '#000',
            borderRadius: isFullscreen ? 0 : 16,
            position: 'relative', overflow: 'hidden',
            cursor: showControls ? 'default' : 'none',
            boxShadow: '0 20px 60px rgba(0,0,0,.6)',
          }}
        >
          {/* ── Real video ── */}
          {hasVideo && (
            <video
              ref={videoRef}
              src={VIDEO_SOURCES[episode.id]}
              onClick={togglePlay}
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleTimeUpdate}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => { setIsPlaying(false); setShowControls(true); onNext?.(); }}
              style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
            />
          )}

          {/* ── Placeholder (no video file yet) ── */}
          {!hasVideo && (
            <div
              onClick={togglePlay}
              style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
            >
              <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(135deg,${episode.c1},${episode.c2})` }} />
              <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(45deg,transparent,transparent 30px,rgba(255,255,255,.03) 30px,rgba(255,255,255,.03) 60px)' }} />
              <div style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
                <div style={{ fontSize: 'clamp(2.5rem,7vw,5rem)', animation: 'charBounce 1s ease-in-out infinite alternate', marginBottom: '1rem' }}>{episode.chars}</div>
                <div style={{ fontFamily: "'Baloo 2',cursive", fontSize: 'clamp(.9rem,2.5vw,1.5rem)', fontWeight: 900, color: 'white', textShadow: '0 2px 20px rgba(0,0,0,.5)', padding: '0 1.5rem' }}>{episode.title}</div>
                <div style={{ color: 'rgba(255,255,255,.65)', fontSize: '.85rem', fontWeight: 700, marginTop: 6 }}>{episode.num} • {episode.month}</div>
                <div style={{ marginTop: 16, background: 'rgba(0,0,0,.4)', border: '1px solid rgba(255,255,255,.2)', borderRadius: 8, padding: '8px 18px', display: 'inline-block', color: 'rgba(255,255,255,.75)', fontSize: '.75rem', fontWeight: 700 }}>
                  📂 Ajoute ta vidéo dans <code style={{ color: '#FFD700' }}>public/videos/</code> puis configure <code style={{ color: '#FFD700' }}>VIDEO_SOURCES</code>
                </div>
              </div>
            </div>
          )}

          {/* ── Center play button ── */}
          {!isPlaying && (
            <div
              onClick={togglePlay}
              style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 8, opacity: showControls ? 1 : 0, transition: 'opacity .3s' }}
            >
              <div style={{ width: 72, height: 72, background: 'rgba(255,255,255,.92)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', boxShadow: '0 8px 32px rgba(0,0,0,.5)' }}>▶️</div>
            </div>
          )}

          {/* ── Controls overlay ── */}
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 10,
            background: 'linear-gradient(0deg,rgba(0,0,0,.92) 0%,rgba(0,0,0,.5) 60%,transparent 100%)',
            padding: '2.5rem 1rem .8rem',
            opacity: showControls ? 1 : 0, transition: 'opacity .35s',
            pointerEvents: showControls ? 'auto' : 'none',
          }}>
            {/* Progress bar */}
            <div onClick={handleSeek} style={{ width: '100%', height: 5, background: 'rgba(255,255,255,.2)', borderRadius: 4, cursor: 'pointer', position: 'relative', marginBottom: 10 }}>
              <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: `${buffered}%`, background: 'rgba(255,255,255,.3)', borderRadius: 4 }} />
              <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: `${progress}%`, background: '#FFD700', borderRadius: 4, transition: 'width .2s linear' }}>
                <div style={{ position: 'absolute', right: -7, top: '50%', transform: 'translateY(-50%)', width: 15, height: 15, background: '#FFD700', borderRadius: '50%', boxShadow: '0 0 8px rgba(255,215,0,.8)' }} />
              </div>
            </div>

            {/* Buttons row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Btn onClick={togglePlay}>{isPlaying ? '⏸' : '▶️'}</Btn>
              <Btn onClick={() => skip(-10)} title="Reculer 10s"><SmallLabel>⏮ 10s</SmallLabel></Btn>
              <Btn onClick={() => skip(10)} title="Avancer 10s"><SmallLabel>10s ⏭</SmallLabel></Btn>
              <Btn onClick={onNext} title="Épisode suivant">⏭</Btn>

              {/* Volume */}
              <Btn onClick={toggleMute}>{isMuted || volume === 0 ? '🔇' : volume < 0.5 ? '🔉' : '🔊'}</Btn>
              <input type="range" min="0" max="1" step="0.05" value={isMuted ? 0 : volume} onChange={changeVolume}
                style={{ width: 65, accentColor: '#FFD700', cursor: 'pointer' }} />

              {/* Time */}
              <span style={{ color: 'rgba(255,255,255,.85)', fontSize: '.8rem', fontWeight: 700, flex: 1, textAlign: 'center', whiteSpace: 'nowrap' }}>
                {fmt(currentTime)} / {fmt(duration)}
              </span>

              {/* Speed */}
              <select
                defaultValue="1"
                onChange={e => { if (videoRef.current) videoRef.current.playbackRate = parseFloat(e.target.value); }}
                style={{ background: 'rgba(255,255,255,.15)', border: '1px solid rgba(255,255,255,.25)', color: 'white', borderRadius: 6, padding: '3px 5px', fontSize: '.73rem', fontWeight: 700, cursor: 'pointer' }}
              >
                {['0.5','0.75','1','1.25','1.5','2'].map(s => <option key={s} value={s}>{s}×</option>)}
              </select>

              {/* Fullscreen */}
              <Btn onClick={toggleFullscreen} title={isFullscreen ? 'Quitter plein écran' : 'Plein écran'}>
                {isFullscreen ? '⊡' : '⛶'}
              </Btn>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Now Playing Bar ─── */}
      <div style={{ padding: '1rem 1.5rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
        <div>
          <div style={{ fontSize: '.78rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1, color: '#FFD700', marginBottom: 4 }}>
            {episode.num} — {episode.month}
          </div>
          <div style={{ fontFamily: "'Baloo 2',cursive", fontSize: '1.4rem', fontWeight: 900, color: 'white', lineHeight: 1.1, marginBottom: 6 }}>
            {episode.title}
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {[episode.tag, episode.age === 'all' ? '🌍 3–10 ans' : episode.age === '3-6' ? '🐣 3–6 ans' : '🦁 6–10 ans', '⏱ 30 min'].map((t, i) => (
              <span key={i} style={{ padding: '3px 12px', borderRadius: 50, fontSize: '.75rem', fontWeight: 800, background: 'rgba(255,255,255,.1)', color: 'rgba(255,255,255,.8)', border: '1px solid rgba(255,255,255,.15)' }}>{t}</span>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => setIsFav(f => !f)} style={{ padding: '9px 20px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontWeight: 800, fontSize: '.85rem', cursor: 'pointer', border: '2px solid rgba(255,255,255,.25)', background: isFav ? 'rgba(255,80,80,.2)' : 'rgba(255,255,255,.08)', color: 'white' }}>
            {isFav ? '♥️ Ajouté' : '♡ Favori'}
          </button>
          <button onClick={togglePlay} style={{ padding: '9px 20px', borderRadius: 50, fontFamily: "'Nunito',sans-serif", fontWeight: 800, fontSize: '.85rem', cursor: 'pointer', background: '#FFD700', color: '#1A0A2E', border: '2px solid #FFD700' }}>
            {isPlaying ? '⏸ Pause' : '▶️ Regarder'}
          </button>
        </div>
      </div>
    </div>
  );
}

function Btn({ onClick, children, title }) {
  return (
    <button onClick={onClick} title={title}
      style={{ background: 'none', border: 'none', color: 'white', fontSize: '1.05rem', cursor: 'pointer', padding: '4px 5px', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'transform .15s' }}
      onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.25)'}
      onMouseLeave={e => e.currentTarget.style.transform = ''}
    >{children}</button>
  );
}

function SmallLabel({ children }) {
  return <span style={{ fontSize: '.68rem', fontWeight: 900, color: 'white', whiteSpace: 'nowrap' }}>{children}</span>;
}