import { useState, useEffect } from 'react';

const PILIERS = [
  { icon: '⚡', label: 'Défis Énergie', desc: 'Circuits dynamiques pour libérer l\'énergie des enfants', color: '#FF6B35', bg: '#FFF3E0' },
  { icon: '🧘', label: 'Zone Zen', desc: 'Yoga & respiration pour calmer le corps et l\'esprit', color: '#2E7D32', bg: '#E8F5E9' },
  { icon: '✨', label: 'Super Pouvoirs', desc: 'Mobilité & souplesse pour des corps agiles et forts', color: '#1565C0', bg: '#E3F2FD' },
  { icon: '🏃', label: 'Aventure Cardio', desc: 'Courses et danses pour un cœur en pleine forme', color: '#AD1457', bg: '#FCE4EC' },
];

const TEMOIGNAGES = [
  { name: 'Ama K.', ville: 'Abidjan', emoji: '👩🏾', text: 'Mes enfants réclament Coach Mimi chaque matin avant l\'école. Ils sont plus calmes et concentrés.', stars: 5 },
  { name: 'Fatou D.', ville: 'Dakar', emoji: '👩🏿', text: 'Enfin une plateforme pensée pour nos enfants africains ! Les personnages leur ressemblent.', stars: 5 },
  { name: 'Marie-Claire T.', ville: 'Douala', emoji: '👩🏾', text: 'Mon fils de 5 ans fait ses séances tout seul maintenant. Coach Mimi a changé notre routine.', stars: 5 },
];

const PLANS = [
  { label: 'Mensuel', price: '185 000', unit: 'FCFA / mois', months: 1, saving: null },
  { label: '2 mois', price: '320 000', unit: 'FCFA', months: 2, saving: '50 000 FCFA économisés' },
  { label: '6 mois', price: '450 000', unit: 'FCFA', months: 6, saving: '660 000 FCFA économisés', popular: true },
  { label: '12 mois', price: '900 000', unit: 'FCFA', months: 12, saving: '1 320 000 FCFA économisés' },
];

export default function LandingPage({ onLogin, onSignup }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial(i => (i + 1) % TEMOIGNAGES.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ fontFamily: "'Nunito', sans-serif", color: '#1A0A2E', overflowX: 'hidden', background: '#FFF9FE', width: '100%', minHeight: '100vh', margin: 0, padding: 0 }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800;900&family=Nunito:wght@400;600;700;800;900&display=swap');
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-16px)} }
        @keyframes floatSlow { 0%,100%{transform:translateY(0) rotate(-3deg)} 50%{transform:translateY(-10px) rotate(3deg)} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:.3} }
        @keyframes slideIn { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.05)} }
        html, body, #root { margin: 0 !important; padding: 0 !important; width: 100% !important; overflow-x: hidden !important; }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-thumb { background: rgba(107,45,139,.3); border-radius: 6px; }
      `}</style>

      {/* ═══════════════ NAVBAR ═══════════════ */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrolled ? 'rgba(26,10,46,.97)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        transition: 'all .3s ease',
        padding: '0 2rem', height: 68,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,.4)' : 'none',
      }}>
        <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: '1.5rem', fontWeight: 900, color: 'white' }}>
          Coach Mimi <span style={{ color: '#FFD700' }}>TV</span> 🏆
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <button onClick={onLogin} style={{
            padding: '8px 22px', borderRadius: 50,
            border: '2px solid rgba(255,255,255,.4)',
            background: 'transparent', color: 'white',
            fontFamily: "'Nunito', sans-serif", fontWeight: 800, fontSize: '.9rem',
            cursor: 'pointer', transition: 'all .2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,.1)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
          >Connexion</button>
          <button onClick={onSignup} style={{
            padding: '8px 22px', borderRadius: 50,
            border: '2px solid #FFD700',
            background: '#FFD700', color: '#1A0A2E',
            fontFamily: "'Nunito', sans-serif", fontWeight: 900, fontSize: '.9rem',
            cursor: 'pointer', transition: 'all .2s',
            animation: 'pulse 2s infinite',
          }}>Commencer 🚀</button>
        </div>
      </nav>

      {/* ═══════════════ HERO ═══════════════ */}
      <section style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg,#1A0A2E 0%,#3D1260 40%,#6B2D8B 100%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        textAlign: 'center', padding: '6rem 1.5rem 3rem',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Background deco */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
          {[...Array(6)].map((_, i) => (
            <div key={i} style={{
              position: 'absolute',
              width: `${120 + i * 60}px`, height: `${120 + i * 60}px`,
              borderRadius: '50%',
              background: `rgba(${i % 2 ? '255,215,0' : '155,77,192'},.06)`,
              top: `${[10, 60, 30, 70, 20, 80][i]}%`,
              left: `${[5, 80, 50, 20, 90, 40][i]}%`,
              transform: 'translate(-50%,-50%)',
              animation: `floatSlow ${4 + i}s ease-in-out infinite`,
            }} />
          ))}
        </div>

        {/* Live badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: 'rgba(239,68,68,.15)', border: '1px solid rgba(239,68,68,.4)',
          color: '#FCA5A5', borderRadius: 50, padding: '6px 16px',
          fontSize: '.78rem', fontWeight: 800, letterSpacing: 1,
          textTransform: 'uppercase', marginBottom: '1.5rem',
          animation: 'slideIn .6s ease',
        }}>
          <span style={{ width: 8, height: 8, background: '#EF4444', borderRadius: '50%', display: 'inline-block', animation: 'blink 1.2s infinite' }} />
          Nouveau contenu chaque mois
        </div>

        {/* Emoji characters */}
        <div style={{ fontSize: 'clamp(3rem,10vw,6rem)', marginBottom: '1.5rem', animation: 'float 3s ease-in-out infinite', lineHeight: 1 }}>
          👩🏾‍🏫⚡👦🏿👧🏽
        </div>

        {/* Main title */}
        <h1 style={{
          fontFamily: "'Baloo 2', cursive",
          fontSize: 'clamp(2rem,6vw,4.5rem)',
          fontWeight: 900, color: 'white', lineHeight: 1.1,
          marginBottom: '1.2rem',
          animation: 'slideIn .8s ease .2s both',
        }}>
          Le sport qui rend<br />
          <span style={{ color: '#FFD700' }}>tes enfants invincibles</span> 🏆
        </h1>

        <p style={{
          fontSize: 'clamp(1rem,2.5vw,1.25rem)',
          color: 'rgba(255,255,255,.75)', fontWeight: 600,
          maxWidth: 540, lineHeight: 1.7, marginBottom: '2.5rem',
          animation: 'slideIn .8s ease .4s both',
        }}>
          Coach Mimi guide tes enfants (3–10 ans) à travers des séances de sport amusantes, accessibles depuis chez toi. En français et en anglais.
        </p>

        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center', animation: 'slideIn .8s ease .6s both' }}>
          <button onClick={onSignup} style={{
            padding: '16px 40px', borderRadius: 50, fontSize: '1.1rem',
            fontFamily: "'Baloo 2', cursive", fontWeight: 900,
            background: '#FFD700', color: '#1A0A2E', border: 'none',
            cursor: 'pointer', boxShadow: '0 8px 32px rgba(255,215,0,.4)',
            transition: 'all .2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 14px 40px rgba(255,215,0,.5)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 8px 32px rgba(255,215,0,.4)'; }}
          >🚀 Commencer maintenant</button>
          <button onClick={() => document.getElementById('piliers').scrollIntoView({ behavior: 'smooth' })} style={{
            padding: '16px 40px', borderRadius: 50, fontSize: '1.1rem',
            fontFamily: "'Baloo 2', cursive", fontWeight: 900,
            background: 'transparent', color: 'white',
            border: '2px solid rgba(255,255,255,.35)', cursor: 'pointer', transition: 'all .2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,.1)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
          >Voir les épisodes ▾</button>
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', gap: '3rem', marginTop: '4rem', flexWrap: 'wrap', justifyContent: 'center', animation: 'slideIn .8s ease .8s both' }}>
          {[['24+', 'Épisodes'], ['4', 'Piliers sport'], ['3–10', 'Ans'], ['FR+EN', 'Langues']].map(([val, lab]) => (
            <div key={lab} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: '2rem', fontWeight: 900, color: '#FFD700' }}>{val}</div>
              <div style={{ fontSize: '.8rem', color: 'rgba(255,255,255,.55)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1 }}>{lab}</div>
            </div>
          ))}
        </div>

        {/* Scroll arrow */}
        <div style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)', color: 'rgba(255,255,255,.4)', fontSize: '1.5rem', animation: 'float 2s ease-in-out infinite' }}>↓</div>
      </section>

      {/* ═══════════════ PILIERS ═══════════════ */}
      <section id="piliers" style={{ padding: '5rem 1.5rem', background: 'white' }}>
        <div style={{ maxWidth: 960, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div style={{ fontSize: '.75rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: 2, color: '#9B4DC0', marginBottom: 8 }}>Le programme</div>
            <h2 style={{ fontFamily: "'Baloo 2', cursive", fontSize: 'clamp(1.6rem,4vw,2.5rem)', fontWeight: 900, color: '#1A0A2E', marginBottom: 12 }}>
              4 piliers pour un enfant<br /><span style={{ color: '#6B2D8B' }}>épanoui et en forme</span>
            </h2>
            <p style={{ color: '#666', fontSize: '1rem', maxWidth: 480, margin: '0 auto', lineHeight: 1.7 }}>
              Chaque épisode est conçu par des professionnels du sport pour les enfants africains, avec des personnages qui leur ressemblent.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '1.2rem' }}>
            {PILIERS.map(p => (
              <div key={p.label} style={{
                background: p.bg, borderRadius: 20, padding: '2rem 1.5rem',
                textAlign: 'center', border: `2px solid ${p.color}20`,
                transition: 'all .25s',
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = `0 16px 40px ${p.color}25`; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
              >
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{p.icon}</div>
                <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: '1.1rem', fontWeight: 900, color: p.color, marginBottom: 8 }}>{p.label}</div>
                <div style={{ fontSize: '.85rem', color: '#555', lineHeight: 1.6 }}>{p.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ COMMENT ÇA MARCHE ═══════════════ */}
      <section style={{ padding: '5rem 1.5rem', background: '#FFF9FE' }}>
        <div style={{ maxWidth: 860, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ fontSize: '.75rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: 2, color: '#9B4DC0', marginBottom: 8 }}>Simple comme bonjour</div>
          <h2 style={{ fontFamily: "'Baloo 2', cursive", fontSize: 'clamp(1.6rem,4vw,2.5rem)', fontWeight: 900, marginBottom: '3rem' }}>
            Prêt en <span style={{ color: '#FFD700', textShadow: '0 2px 0 #e6c200' }}>3 étapes</span>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '2rem' }}>
            {[
              { n: '1', icon: '📝', title: 'Crée ton compte', desc: 'Inscription rapide en 30 secondes avec ton email.' },
              { n: '2', icon: '💵', title: 'Paye en espèces', desc: 'Contacte Coach Mimi, paie en espèces. Ton accès est activé dans la journée.' },
              { n: '3', icon: '🎬', title: 'Lance les séances', desc: 'Accès immédiat à tous les épisodes depuis ton téléphone ou ordinateur.' },
            ].map(step => (
              <div key={step.n} style={{ position: 'relative' }}>
                <div style={{
                  position: 'absolute', top: -16, left: '50%', transform: 'translateX(-50%)',
                  width: 36, height: 36, borderRadius: '50%',
                  background: 'linear-gradient(135deg,#6B2D8B,#9B4DC0)',
                  color: 'white', fontFamily: "'Baloo 2', cursive", fontWeight: 900, fontSize: '1rem',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 4px 16px rgba(107,45,139,.4)',
                }}>{step.n}</div>
                <div style={{ background: 'white', borderRadius: 20, padding: '2.5rem 1.5rem 1.5rem', boxShadow: '0 4px 24px rgba(107,45,139,.08)' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{step.icon}</div>
                  <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: '1.1rem', fontWeight: 900, marginBottom: 8, color: '#1A0A2E' }}>{step.title}</div>
                  <div style={{ fontSize: '.88rem', color: '#666', lineHeight: 1.6 }}>{step.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ TÉMOIGNAGES ═══════════════ */}
      <section style={{ padding: '5rem 1.5rem', background: 'linear-gradient(135deg,#1A0A2E,#3D1260)' }}>
        <div style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ fontSize: '.75rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: 2, color: '#FFD700', marginBottom: 8 }}>Témoignages</div>
          <h2 style={{ fontFamily: "'Baloo 2', cursive", fontSize: 'clamp(1.6rem,4vw,2.2rem)', fontWeight: 900, color: 'white', marginBottom: '3rem' }}>
            Les familles adorent Coach Mimi
          </h2>
          <div style={{ position: 'relative', minHeight: 200 }}>
            {TEMOIGNAGES.map((t, i) => (
              <div key={i} style={{
                position: 'absolute', inset: 0,
                opacity: i === activeTestimonial ? 1 : 0,
                transform: i === activeTestimonial ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all .5s ease',
                pointerEvents: i === activeTestimonial ? 'auto' : 'none',
              }}>
                <div style={{
                  background: 'rgba(255,255,255,.08)', border: '1px solid rgba(255,255,255,.12)',
                  borderRadius: 24, padding: '2.5rem 2rem',
                }}>
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{t.emoji}</div>
                  <div style={{ color: '#FFD700', fontSize: '1.2rem', marginBottom: '1rem' }}>{'★'.repeat(t.stars)}</div>
                  <p style={{ color: 'rgba(255,255,255,.85)', fontSize: '1rem', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '1.2rem' }}>
                    "{t.text}"
                  </p>
                  <div style={{ color: '#FFD700', fontWeight: 800, fontSize: '.9rem' }}>{t.name}</div>
                  <div style={{ color: 'rgba(255,255,255,.45)', fontSize: '.8rem' }}>{t.ville}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: '14rem' }}>
            {TEMOIGNAGES.map((_, i) => (
              <button key={i} onClick={() => setActiveTestimonial(i)} style={{
                width: i === activeTestimonial ? 24 : 8, height: 8, borderRadius: 4,
                background: i === activeTestimonial ? '#FFD700' : 'rgba(255,255,255,.25)',
                border: 'none', cursor: 'pointer', transition: 'all .3s',
              }} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ TARIFS ═══════════════ */}
      <section id="tarifs" style={{ padding: '5rem 1.5rem', background: '#FFF9FE' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div style={{ fontSize: '.75rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: 2, color: '#9B4DC0', marginBottom: 8 }}>Abonnements</div>
            <h2 style={{ fontFamily: "'Baloo 2', cursive", fontSize: 'clamp(1.6rem,4vw,2.5rem)', fontWeight: 900, marginBottom: 12 }}>
              Choisissez votre formule
            </h2>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#E8F5E9', border: '1px solid #A5D6A7', borderRadius: 50, padding: '6px 16px', fontSize: '.85rem', fontWeight: 700, color: '#2E7D32' }}>
              💵 Paiement en espèces · Orange Money · Wave · MTN
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(190px,1fr))', gap: '1rem' }}>
            {PLANS.map(plan => (
              <div key={plan.label} style={{
                background: plan.popular ? 'linear-gradient(135deg,#6B2D8B,#9B4DC0)' : 'white',
                border: `2px solid ${plan.popular ? '#FFD700' : '#E8D5F5'}`,
                borderRadius: 20, padding: '1.8rem 1.2rem', textAlign: 'center',
                position: 'relative', transition: 'all .25s',
                boxShadow: plan.popular ? '0 20px 60px rgba(107,45,139,.35)' : '0 2px 16px rgba(107,45,139,.06)',
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; }}
              >
                {plan.popular && (
                  <div style={{ position: 'absolute', top: -13, left: '50%', transform: 'translateX(-50%)', background: '#FFD700', color: '#1A0A2E', fontSize: '.7rem', fontWeight: 900, padding: '3px 14px', borderRadius: 50, whiteSpace: 'nowrap', textTransform: 'uppercase' }}>
                    ⭐ Meilleure offre
                  </div>
                )}
                <div style={{ fontSize: '.75rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: 1.5, color: plan.popular ? '#FFD700' : '#9B4DC0', marginBottom: 10 }}>{plan.label}</div>
                <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: '1.8rem', fontWeight: 900, color: plan.popular ? 'white' : '#1A0A2E', lineHeight: 1 }}>{plan.price}</div>
                <div style={{ fontSize: '.78rem', color: plan.popular ? 'rgba(255,255,255,.6)' : '#999', fontWeight: 700, marginBottom: 10 }}>{plan.unit}</div>
                {plan.saving && <div style={{ fontSize: '.73rem', color: plan.popular ? '#FFD700' : '#2ECC71', fontWeight: 800, marginBottom: 16 }}>✓ {plan.saving}</div>}
                <button onClick={onSignup} style={{
                  width: '100%', padding: '10px', borderRadius: 50,
                  fontFamily: "'Baloo 2', cursive", fontSize: '.95rem', fontWeight: 800,
                  cursor: 'pointer', border: `2px solid ${plan.popular ? '#FFD700' : '#9B4DC0'}`,
                  background: plan.popular ? '#FFD700' : 'transparent',
                  color: plan.popular ? '#1A0A2E' : '#6B2D8B',
                  transition: 'all .2s',
                }}>Choisir →</button>
              </div>
            ))}
          </div>
          <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '.85rem', color: '#999', fontWeight: 600 }}>
            💬 Après inscription, contacte Coach Mimi sur WhatsApp pour valider ton paiement en espèces.
          </p>
        </div>
      </section>

      {/* ═══════════════ CTA FINAL ═══════════════ */}
      <section style={{
        padding: '5rem 1.5rem',
        background: 'linear-gradient(135deg,#FF6B35,#FFD700)',
        textAlign: 'center',
      }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem', animation: 'float 3s ease-in-out infinite' }}>🏆</div>
        <h2 style={{ fontFamily: "'Baloo 2', cursive", fontSize: 'clamp(1.8rem,4vw,3rem)', fontWeight: 900, color: '#1A0A2E', marginBottom: '1rem' }}>
          Rejoins les Mini Champions dès aujourd'hui !
        </h2>
        <p style={{ fontSize: '1.05rem', color: 'rgba(26,10,46,.7)', fontWeight: 600, marginBottom: '2rem' }}>
          Des centaines de familles à travers l'Afrique ont déjà commencé.
        </p>
        <button onClick={onSignup} style={{
          padding: '18px 50px', borderRadius: 50, fontSize: '1.2rem',
          fontFamily: "'Baloo 2', cursive", fontWeight: 900,
          background: '#1A0A2E', color: 'white', border: 'none',
          cursor: 'pointer', boxShadow: '0 8px 32px rgba(26,10,46,.4)',
          transition: 'all .2s',
        }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.05)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = ''; }}
        >
          🚀 Créer mon compte gratuitement
        </button>
      </section>

      {/* ═══════════════ FOOTER ═══════════════ */}
      <footer style={{ background: '#0D0520', padding: '2.5rem 1.5rem', textAlign: 'center' }}>
        <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: '1.3rem', fontWeight: 900, color: 'white', marginBottom: 8 }}>
          Coach Mimi <span style={{ color: '#FFD700' }}>TV</span> 🏆
        </div>
        <p style={{ color: 'rgba(255,255,255,.35)', fontSize: '.8rem', fontWeight: 600 }}>
          © 2025 Coach Mimi TV · Fait avec ❤️ pour les enfants d'Afrique
        </p>
      </footer>
    </div>
  );
}