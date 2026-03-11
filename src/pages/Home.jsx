import { useState, useMemo } from 'react';
import Topbar from '../components/Topbar';
import Sidebar from '../components/Sidebar';
import VideoPlayer from '../components/VideoPlayer';
import EpisodeCard from '../components/progression/EpisodeCard';
import EpisodeModal from '../components/progression/EpisodeModal';
import PricingSection from '../components/progression/PricingSection';
import { EPISODES, MONTHS_META, PILIER_TITLES } from '../data/episodes';

const FILTER_CHIPS = [
  { label: '🎬 Tous', filter: 'all' },
  { label: '⚡ Défis Énergie', filter: 'energie' },
  { label: '🧘 Zone Zen', filter: 'zen' },
  { label: '✨ Super Pouvoirs', filter: 'mobilite' },
  { label: '🏃 Aventure Cardio', filter: 'cardio' },
];

export default function Home() {
  const [pilier, setPilier] = useState('all');
  const [age, setAge] = useState('all');
  const [search, setSearch] = useState('');
  const [month, setMonth] = useState(null);
  const [currentEp, setCurrentEp] = useState(EPISODES[0]);
  const [modalEp, setModalEp] = useState(null);
  const [lang, setLang] = useState('fr');

  const filtered = useMemo(() => {
    if (month) return EPISODES.filter(ep => ep.monthId === month);
    return EPISODES.filter(ep => {
      const mp = pilier === 'all' || ep.pilier === pilier;
      const ma = age === 'all' || ep.age === 'all' || ep.age === age;
      const ms = !search || ep.title.toLowerCase().includes(search.toLowerCase()) || ep.month.toLowerCase().includes(search.toLowerCase());
      return mp && ma && ms;
    });
  }, [pilier, age, search, month]);

  function handleNext() {
    const i = filtered.findIndex(e => e.id === currentEp.id);
    if (i < filtered.length - 1) setCurrentEp(filtered[i + 1]);
  }

  function handlePilierChange(f) {
    setPilier(f);
    setMonth(null);
    setAge('all');
  }

  function handleAgeChange(a) {
    setAge(a);
    setMonth(null);
    setPilier('all');
  }

  function handleMonthChange(m) {
    setMonth(prev => prev === m ? null : m);
    setPilier('all');
  }

  const gridTitle = month
    ? `${MONTHS_META[month].emoji} Épisodes ${MONTHS_META[month].name}`
    : search
      ? `🔍 Résultats pour "${search}"`
      : PILIER_TITLES[pilier];

  return (
    <div style={{ fontFamily: "'Nunito', sans-serif", background: '#FFF9FE', color: '#1A0A2E', minHeight: '100vh', width: '100vw', maxWidth: '100%', overflowX: 'hidden', margin: 0, padding: 0 }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;600;700;800;900&family=Nunito:wght@400;600;700;800;900&display=swap');
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:.3} }
        @keyframes charBounce { from{transform:translateY(0)} to{transform:translateY(-12px)} }
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }
        html, body, #root { margin: 0; padding: 0; width: 100%; overflow-x: hidden; }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-thumb { background: rgba(107,45,139,.2); border-radius: 6px; }
      `}</style>

      <Topbar onSearch={setSearch} lang={lang} onLangChange={setLang} />

      <div style={{ display: 'flex', width: '100%' }}>
        <Sidebar
          currentPilier={pilier}
          currentAge={age}
          currentMonth={month}
          onPilierChange={handlePilierChange}
          onAgeChange={handleAgeChange}
          onMonthChange={handleMonthChange}
        />

        <main style={{ flex: 1, minWidth: 0, overflow: 'hidden' }}>
          <VideoPlayer episode={currentEp} onNext={handleNext} />

          {/* Filter chips */}
          <div style={{
            padding: '1rem 1.5rem', display: 'flex', gap: 8, flexWrap: 'wrap',
            borderBottom: '1px solid rgba(107,45,139,.1)', background: 'white',
            position: 'sticky', top: 64, zIndex: 50,
          }}>
            {FILTER_CHIPS.map(({ label, filter }) => {
              const active = pilier === filter && !month;
              const colorMap = {
                energie: { bg: active ? '#E65100' : '#FFF3E0', fg: active ? 'white' : '#E65100' },
                zen: { bg: active ? '#2E7D32' : '#E8F5E9', fg: active ? 'white' : '#2E7D32' },
                mobilite: { bg: active ? '#1565C0' : '#E3F2FD', fg: active ? 'white' : '#1565C0' },
                cardio: { bg: active ? '#AD1457' : '#FCE4EC', fg: active ? 'white' : '#AD1457' },
                all: { bg: active ? '#6B2D8B' : '#F3EBF8', fg: active ? 'white' : '#6B2D8B' },
              };
              const c = colorMap[filter];
              return (
                <button
                  key={filter}
                  onClick={() => { setPilier(filter); setMonth(null); }}
                  style={{
                    padding: '7px 18px', borderRadius: 50, fontWeight: 800,
                    fontSize: '.82rem', cursor: 'pointer', transition: 'all .2s',
                    background: c.bg, color: c.fg,
                    border: `2px solid ${active ? c.bg : 'transparent'}`,
                    fontFamily: "'Nunito', sans-serif",
                  }}
                >{label}</button>
              );
            })}
          </div>

          {/* Episodes grid */}
          <div style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.2rem' }}>
              <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: '1.3rem', fontWeight: 900, color: '#1A0A2E' }}>
                {gridTitle}
              </div>
              <div style={{ fontSize: '.82rem', color: '#9370B0', fontWeight: 700 }}>
                {filtered.length} épisodes
              </div>
            </div>

            {filtered.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem', color: '#9370B0', fontSize: '1.1rem', fontWeight: 700 }}>
                Aucun épisode trouvé 😕
              </div>
            ) : (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                gap: '1rem',
              }}>
                {filtered.map(ep => (
                  <EpisodeCard
                    key={ep.id}
                    episode={ep}
                    isActive={ep.id === currentEp.id}
                    onClick={(id) => {
                      const found = EPISODES.find(e => e.id === id);
                      if (found) setModalEp(found);
                    }}
                  />
                ))}
              </div>
            )}
          </div>

          <PricingSection />
        </main>
      </div>

      {modalEp && (
        <EpisodeModal
          episode={modalEp}
          onClose={() => setModalEp(null)}
        />
      )}
    </div>
  );
}