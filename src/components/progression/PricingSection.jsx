const plans = [
  {
    duration: 'Mensuel', price: '185 000', unit: 'FCFA / mois', saving: '',
    features: ['Accès complet illimité', 'Tous les piliers HFM', 'FR + EN', 'Nouveaux épisodes chaque mois'],
  },
  {
    duration: '2 mois', price: '320 000', unit: 'FCFA · 160 000 / mois', saving: 'Économisez 50 000 FCFA',
    features: ['Accès complet illimité', 'Tous les piliers HFM', 'FR + EN', 'Nouveaux épisodes chaque mois', 'Support prioritaire'],
  },
  {
    duration: '6 mois', price: '450 000', unit: 'FCFA · 75 000 / mois', saving: 'Économisez 660 000 FCFA',
    popular: true,
    features: ['Accès complet illimité', 'Tous les piliers HFM', 'FR + EN', 'Nouveaux épisodes chaque mois', 'Support prioritaire', 'Accès bêta nouveaux contenus'],
  },
  {
    duration: '12 mois', price: '900 000', unit: 'FCFA · 75 000 / mois', saving: 'Économisez 1 320 000 FCFA',
    features: ['Accès complet illimité', 'Tous les piliers HFM', 'FR + EN', 'Nouveaux épisodes chaque mois', 'Support prioritaire', 'Accès bêta nouveaux contenus', 'Appel mensuel Coach Mimi'],
  },
];

export default function PricingSection() {
  return (
    <div style={{ background: 'linear-gradient(180deg,#1A0A2E,#2D0F50)', padding: '3rem 1.5rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <div style={{ fontSize: '.75rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: 2, color: '#FFD700', marginBottom: '.5rem' }}>
          Abonnements
        </div>
        <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: '2rem', fontWeight: 900, color: 'white', marginBottom: '.5rem' }}>
          Choisissez votre formule
        </div>
        <div style={{ color: 'rgba(255,255,255,.55)', fontSize: '.95rem', fontWeight: 600 }}>
          Accès illimité à tous les épisodes · FR + EN · Annulable à tout moment
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))',
        gap: '1rem', maxWidth: 900, margin: '0 auto',
      }}>
        {plans.map((plan, i) => (
          <div
            key={i}
            style={{
              background: plan.popular ? 'rgba(107,45,139,.35)' : 'rgba(255,255,255,.06)',
              border: `2px solid ${plan.popular ? '#FFD700' : 'rgba(255,255,255,.1)'}`,
              borderRadius: 20, padding: '1.5rem', textAlign: 'center',
              cursor: 'pointer', transition: 'all .25s', position: 'relative',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.borderColor = plan.popular ? '#FFD700' : '#9B4DC0'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.borderColor = plan.popular ? '#FFD700' : 'rgba(255,255,255,.1)'; }}
          >
            {plan.popular && (
              <div style={{
                position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)',
                background: '#FFD700', color: '#1A0A2E', fontSize: '.7rem', fontWeight: 900,
                padding: '3px 14px', borderRadius: 50, textTransform: 'uppercase', letterSpacing: '.5px', whiteSpace: 'nowrap',
              }}>⭐ Meilleure offre</div>
            )}
            <div style={{ fontSize: '.75rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '1.5px', color: '#FFD700', marginBottom: '.6rem' }}>
              {plan.duration}
            </div>
            <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: '2rem', fontWeight: 900, color: 'white', lineHeight: 1 }}>
              {plan.price}
            </div>
            <div style={{ fontSize: '.8rem', color: 'rgba(255,255,255,.5)', fontWeight: 700, marginBottom: '1rem' }}>
              {plan.unit}
            </div>
            <div style={{ fontSize: '.72rem', color: '#2ECC71', fontWeight: 800, marginBottom: '.8rem', minHeight: 18 }}>
              {plan.saving}
            </div>
            <ul style={{ listStyle: 'none', textAlign: 'left', marginBottom: '1.2rem' }}>
              {plan.features.map((f, j) => (
                <li key={j} style={{ fontSize: '.83rem', color: 'rgba(255,255,255,.75)', fontWeight: 600, padding: '4px 0', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ color: '#FFD700', fontWeight: 900, fontSize: '.85rem' }}>✓</span> {f}
                </li>
              ))}
            </ul>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              style={{
                width: '100%', padding: 10, borderRadius: 50,
                fontFamily: "'Baloo 2', cursive", fontSize: '.95rem', fontWeight: 800,
                cursor: 'pointer', transition: 'all .2s',
                border: `2px solid ${plan.popular ? '#FFD700' : '#9B4DC0'}`,
                background: plan.popular ? '#FFD700' : 'transparent',
                color: plan.popular ? '#1A0A2E' : 'white',
              }}
            >Commencer</button>
          </div>
        ))}
      </div>
    </div>
  );
}