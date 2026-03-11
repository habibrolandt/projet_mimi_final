import { MONTHS_META } from '../data/episodes';

const navItems = [
  { icon: '🏠', label: 'Accueil', filter: 'all' },
  { icon: '⚡', label: 'Défis Énergie', filter: 'energie' },
  { icon: '🧘', label: 'Zone Zen', filter: 'zen' },
  { icon: '✨', label: 'Super Pouvoirs', filter: 'mobilite' },
  { icon: '🏃', label: 'Aventure Cardio', filter: 'cardio' },
];

const ageItems = [
  { icon: '🐣', label: 'Mini (3–6 ans)', age: '3-6' },
  { icon: '🦁', label: 'Super (6–10 ans)', age: '6-10' },
  { icon: '🌍', label: 'Tous les âges', age: 'all' },
];

export default function Sidebar({ currentPilier, currentAge, currentMonth, onPilierChange, onAgeChange, onMonthChange }) {
  const sidebarStyle = {
    width: 260,
    background: 'linear-gradient(180deg,#1A0A2E 0%,#2D0F50 100%)',
    minHeight: 'calc(100vh - 64px)',
    position: 'sticky',
    top: 64,
    height: 'calc(100vh - 64px)',
    overflowY: 'auto',
    padding: '1.2rem 0',
    flexShrink: 0,
  };

  const labelStyle = {
    fontSize: '.68rem', fontWeight: 900, textTransform: 'uppercase',
    letterSpacing: '1.5px', color: 'rgba(255,255,255,.3)',
    padding: '0 1.2rem', marginBottom: '.5rem', display: 'block',
  };

  const itemStyle = (active) => ({
    display: 'flex', alignItems: 'center', gap: 10,
    padding: '10px 1.2rem', cursor: 'pointer',
    borderLeft: `3px solid ${active ? '#FFD700' : 'transparent'}`,
    background: active ? 'rgba(107,45,139,.3)' : 'transparent',
    color: active ? 'white' : 'rgba(255,255,255,.6)',
    fontWeight: 700, fontSize: '.88rem',
    transition: 'all .2s',
  });

  return (
    <aside style={sidebarStyle}>
      {/* Navigation */}
      <div style={{ marginBottom: '1.5rem' }}>
        <span style={labelStyle}>Navigation</span>
        {navItems.map(item => (
          <div
            key={item.filter}
            style={itemStyle(currentPilier === item.filter && !currentAge)}
            onClick={() => onPilierChange(item.filter)}
          >
            <span style={{ fontSize: '1.1rem', width: 22, textAlign: 'center' }}>{item.icon}</span>
            {item.label}
          </div>
        ))}
      </div>

      {/* Monthly programs */}
      <div style={{ marginBottom: '1.5rem' }}>
        <span style={labelStyle}>Programmes mensuels</span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, padding: '0 .8rem' }}>
          {Object.entries(MONTHS_META).map(([id, m]) => (
            <div
              key={id}
              onClick={() => onMonthChange(id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '7px 10px', borderRadius: 10, cursor: 'pointer',
                background: currentMonth === id ? 'rgba(155,77,192,.35)' : 'transparent',
                color: currentMonth === id ? 'white' : 'rgba(255,255,255,.55)',
                fontSize: '.83rem', fontWeight: 700, transition: 'all .2s',
              }}
            >
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: m.color, flexShrink: 0 }} />
              {m.emoji} {m.name}
            </div>
          ))}
        </div>
      </div>

      {/* Age filter */}
      <div>
        <span style={labelStyle}>Tranche d'âge</span>
        {ageItems.map(item => (
          <div
            key={item.age}
            style={itemStyle(currentAge === item.age)}
            onClick={() => onAgeChange(item.age)}
          >
            <span style={{ fontSize: '1.1rem', width: 22, textAlign: 'center' }}>{item.icon}</span>
            {item.label}
          </div>
        ))}
      </div>
    </aside>
  );
}