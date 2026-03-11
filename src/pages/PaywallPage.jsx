import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';

const PLANS = [
  { label: 'Mensuel', price: '185 000', unit: 'FCFA / mois', months: 1 },
  { label: '2 mois', price: '320 000', unit: 'FCFA', saving: 'Économise 50 000 FCFA', months: 2 },
  { label: '6 mois', price: '450 000', unit: 'FCFA', saving: 'Économise 660 000 FCFA', months: 6, popular: true },
  { label: '12 mois', price: '900 000', unit: 'FCFA', saving: 'Économise 1 320 000 FCFA', months: 12 },
];

const WHATSAPP_NUMBER = '+2250715151408'; // ← Remplace par le vrai numéro WhatsApp de Coach Mimi

export default function PaywallPage() {
  const { user } = useAuth();

  function openWhatsApp(plan) {
    const msg = encodeURIComponent(
      `Bonjour Coach Mimi ! 👋\n\nJe souhaite m'abonner à Coach Mimi TV.\n\n📋 Formule choisie : ${plan.label} — ${plan.price} FCFA\n📧 Mon email : ${user?.email}\n\nMerci de me confirmer les modalités de paiement en espèces. 🙏`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    window.location.reload();
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg,#1A0A2E 0%,#2D0F50 100%)',
      fontFamily: "'Nunito', sans-serif",
      padding: '2rem 1rem',
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800;900&family=Nunito:wght@400;600;700;800;900&display=swap');
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
        * { box-sizing: border-box; }
      `}</style>

      {/* Top bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: 960, margin: '0 auto 3rem' }}>
        <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: '1.4rem', fontWeight: 900, color: 'white' }}>
          Coach Mimi <span style={{ color: '#FFD700' }}>TV</span> 🏆
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ color: 'rgba(255,255,255,.5)', fontSize: '.85rem', fontWeight: 600 }}>{user?.email}</span>
          <button onClick={handleLogout} style={{
            padding: '7px 16px', borderRadius: 50,
            border: '1px solid rgba(255,255,255,.2)', background: 'rgba(255,255,255,.08)',
            color: 'rgba(255,255,255,.7)', fontSize: '.8rem', fontWeight: 700, cursor: 'pointer',
            fontFamily: "'Nunito', sans-serif",
          }}>Déconnexion</button>
        </div>
      </div>

      <div style={{ maxWidth: 860, margin: '0 auto', textAlign: 'center' }}>
        {/* Hero */}
        <div style={{ marginBottom: '3rem' }}>
          <div style={{ fontSize: '4rem', animation: 'float 3s ease-in-out infinite', marginBottom: '1.2rem' }}>🔐</div>
          <h1 style={{ fontFamily: "'Baloo 2', cursive", fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: 'white', marginBottom: '1rem' }}>
            Ton compte est créé ! 🎉
          </h1>
          <p style={{ color: 'rgba(255,255,255,.65)', fontSize: '1rem', lineHeight: 1.7, maxWidth: 480, margin: '0 auto' }}>
            Il te reste une étape : choisir ta formule et contacter Coach Mimi pour valider ton paiement en espèces. Ton accès sera activé dans la journée.
          </p>
        </div>

        {/* How it works */}
        <div style={{
          display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap',
          marginBottom: '3rem',
        }}>
          {[
            { n: '1', icon: '👇', text: 'Choisis ta formule ci-dessous' },
            { n: '2', icon: '💬', text: 'Clique "Contacter sur WhatsApp"' },
            { n: '3', icon: '💵', text: 'Paie en espèces à Coach Mimi' },
            { n: '4', icon: '✅', text: 'Ton accès est activé dans la journée' },
          ].map(step => (
            <div key={step.n} style={{
              background: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.1)',
              borderRadius: 16, padding: '1.2rem 1rem', minWidth: 140, flex: '1 1 140px', maxWidth: 180,
            }}>
              <div style={{ fontSize: '1.8rem', marginBottom: 8 }}>{step.icon}</div>
              <div style={{ color: '#FFD700', fontWeight: 900, fontSize: '.75rem', marginBottom: 4 }}>Étape {step.n}</div>
              <div style={{ color: 'rgba(255,255,255,.7)', fontSize: '.82rem', fontWeight: 600, lineHeight: 1.4 }}>{step.text}</div>
            </div>
          ))}
        </div>

        {/* Plans */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: '1rem', marginBottom: '2rem' }}>
          {PLANS.map(plan => (
            <div key={plan.label} style={{
              background: plan.popular ? 'rgba(107,45,139,.5)' : 'rgba(255,255,255,.06)',
              border: `2px solid ${plan.popular ? '#FFD700' : 'rgba(255,255,255,.12)'}`,
              borderRadius: 20, padding: '1.8rem 1.2rem', textAlign: 'center',
              position: 'relative', transition: 'all .25s',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; }}
            >
              {plan.popular && (
                <div style={{
                  position: 'absolute', top: -13, left: '50%', transform: 'translateX(-50%)',
                  background: '#FFD700', color: '#1A0A2E', fontSize: '.68rem', fontWeight: 900,
                  padding: '3px 12px', borderRadius: 50, whiteSpace: 'nowrap', textTransform: 'uppercase',
                }}>⭐ Meilleure offre</div>
              )}
              <div style={{ fontSize: '.75rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: 1.5, color: '#FFD700', marginBottom: 10 }}>{plan.label}</div>
              <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: '1.7rem', fontWeight: 900, color: 'white', lineHeight: 1 }}>{plan.price}</div>
              <div style={{ fontSize: '.78rem', color: 'rgba(255,255,255,.5)', marginBottom: 8 }}>{plan.unit}</div>
              {plan.saving && <div style={{ fontSize: '.72rem', color: '#2ECC71', fontWeight: 800, marginBottom: 12 }}>✓ {plan.saving}</div>}
              {!plan.saving && <div style={{ marginBottom: 12 }} />}
              <button
                onClick={() => openWhatsApp(plan)}
                style={{
                  width: '100%', padding: '11px', borderRadius: 50,
                  fontFamily: "'Baloo 2', cursive", fontSize: '.9rem', fontWeight: 900,
                  cursor: 'pointer', border: `2px solid ${plan.popular ? '#FFD700' : 'rgba(255,255,255,.25)'}`,
                  background: plan.popular ? '#FFD700' : 'transparent',
                  color: plan.popular ? '#1A0A2E' : 'white',
                  transition: 'all .2s',
                }}
              >
                💬 WhatsApp →
              </button>
            </div>
          ))}
        </div>

        <p style={{ color: 'rgba(255,255,255,.35)', fontSize: '.82rem', fontWeight: 600 }}>
          Après validation du paiement, Coach Mimi active ton accès manuellement. Tu reçois une confirmation par email.
        </p>
      </div>
    </div>
  );
}