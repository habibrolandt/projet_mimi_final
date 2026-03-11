import { useState, useEffect } from 'react';
import { activateSubscription, deactivateSubscription } from '../../lib/supabase';
import { supabase } from '../../lib/supabase';

const PLANS = [
  { label: 'Mensuel', months: 1 },
  { label: '2 mois', months: 2 },
  { label: '6 mois', months: 6 },
  { label: '12 mois', months: 12 },
];

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [actionLoading, setActionLoading] = useState(null);
  const [toast, setToast] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState({});

  useEffect(() => { loadUsers(); }, []);

  async function loadUsers() {
    setLoading(true);
    // Récupère depuis la table profiles + subscriptions
    const { data: profiles } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false });

    const { data: subs } = await supabase
      .from('subscriptions')
      .select('*');

    const merged = (profiles || []).map(p => ({
      id: p.id,
      email: p.email || '—',
      fullName: p.full_name || '—',
      createdAt: p.created_at,
      subscription: subs?.find(s => s.user_id === p.id) || null,
    }));

    setUsers(merged);
    setLoading(false);
  }

  async function handleActivate(userId, email) {
    const months = selectedPlan[userId] || 1;
    const plan = PLANS.find(p => p.months === months)?.label || 'Mensuel';
    setActionLoading(userId);
    const { error } = await activateSubscription(userId, plan, months);
    if (error) { showToast('❌ Erreur : ' + error.message, 'error'); }
    else { showToast(`✅ Abonnement activé pour ${email}`, 'success'); loadUsers(); }
    setActionLoading(null);
  }

  async function handleDeactivate(userId, email) {
    setActionLoading(userId);
    const { error } = await deactivateSubscription(userId);
    if (error) { showToast('❌ Erreur : ' + error.message, 'error'); }
    else { showToast(`🚫 Abonnement désactivé pour ${email}`, 'warning'); loadUsers(); }
    setActionLoading(null);
  }

  function showToast(msg, type) {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 4000);
  }

  function isActive(sub) {
    if (!sub || sub.status !== 'active') return false;
    return new Date(sub.expires_at) > new Date();
  }

  function daysLeft(sub) {
    if (!sub?.expires_at) return 0;
    const diff = new Date(sub.expires_at) - new Date();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    window.location.reload();
  }

  const filtered = users.filter(u =>
    u.email?.toLowerCase().includes(search.toLowerCase()) ||
    u.fullName?.toLowerCase().includes(search.toLowerCase())
  );

  const stats = {
    total: users.length,
    active: users.filter(u => isActive(u.subscription)).length,
    expired: users.filter(u => u.subscription && !isActive(u.subscription)).length,
    noSub: users.filter(u => !u.subscription).length,
  };

  return (
    <div style={{ minHeight: '100vh', background: '#F8F4FF', fontFamily: "'Nunito', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800;900&family=Nunito:wght@400;600;700;800;900&display=swap');
        * { box-sizing: border-box; }
        @keyframes slideDown { from{opacity:0;transform:translateY(-20px)} to{opacity:1;transform:translateY(0)} }
      `}</style>

      {/* Toast */}
      {toast && (
        <div style={{
          position: 'fixed', top: 20, right: 20, zIndex: 9999,
          background: toast.type === 'error' ? '#FEE2E2' : toast.type === 'warning' ? '#FEF3C7' : '#D1FAE5',
          border: `1px solid ${toast.type === 'error' ? '#FCA5A5' : toast.type === 'warning' ? '#FCD34D' : '#6EE7B7'}`,
          color: toast.type === 'error' ? '#DC2626' : toast.type === 'warning' ? '#92400E' : '#065F46',
          borderRadius: 14, padding: '14px 20px', fontWeight: 800, fontSize: '.9rem',
          boxShadow: '0 8px 32px rgba(0,0,0,.15)', animation: 'slideDown .3s ease',
          maxWidth: 340,
        }}>{toast.msg}</div>
      )}

      {/* Header */}
      <div style={{ background: 'linear-gradient(90deg,#1A0A2E,#3D1260)', padding: '0 2rem', height: 68, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: '1.4rem', fontWeight: 900, color: 'white' }}>
          🛡️ Admin · Coach Mimi <span style={{ color: '#FFD700' }}>TV</span>
        </div>
        <button onClick={handleLogout} style={{
          padding: '7px 18px', borderRadius: 50, border: '1px solid rgba(255,255,255,.25)',
          background: 'rgba(255,255,255,.1)', color: 'white', fontWeight: 700, fontSize: '.82rem',
          cursor: 'pointer', fontFamily: "'Nunito', sans-serif",
        }}>Déconnexion</button>
      </div>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '2rem 1.5rem' }}>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: '1rem', marginBottom: '2rem' }}>
          {[
            { label: 'Total comptes', value: stats.total, color: '#6B2D8B', bg: '#F3EBF8', icon: '👥' },
            { label: 'Abonnements actifs', value: stats.active, color: '#2E7D32', bg: '#E8F5E9', icon: '✅' },
            { label: 'Expirés', value: stats.expired, color: '#E65100', bg: '#FFF3E0', icon: '⏰' },
            { label: 'Sans abonnement', value: stats.noSub, color: '#AD1457', bg: '#FCE4EC', icon: '🔒' },
          ].map(s => (
            <div key={s.label} style={{ background: s.bg, borderRadius: 16, padding: '1.2rem', border: `2px solid ${s.color}20` }}>
              <div style={{ fontSize: '1.6rem', marginBottom: 4 }}>{s.icon}</div>
              <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: '2rem', fontWeight: 900, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: '.78rem', fontWeight: 800, color: s.color, opacity: .7, textTransform: 'uppercase', letterSpacing: .5 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Search */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '1.5rem' }}>
          <input
            type="text" placeholder="🔍 Rechercher par nom ou email..."
            value={search} onChange={e => setSearch(e.target.value)}
            style={{
              flex: 1, padding: '12px 18px', borderRadius: 12, border: '2px solid #E8D5F5',
              fontSize: '1rem', fontFamily: "'Nunito', sans-serif", fontWeight: 600, outline: 'none',
            }}
          />
          <button onClick={loadUsers} style={{
            padding: '12px 20px', borderRadius: 12, border: 'none',
            background: '#6B2D8B', color: 'white', fontWeight: 800, fontSize: '.9rem',
            cursor: 'pointer', fontFamily: "'Nunito', sans-serif",
          }}>↺ Actualiser</button>
        </div>

        {/* Users list */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: '#9370B0', fontSize: '1.2rem' }}>⏳ Chargement...</div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {filtered.length === 0 && (
              <div style={{ textAlign: 'center', padding: '3rem', color: '#9370B0', fontWeight: 700 }}>
                Aucun utilisateur trouvé.<br/>
                <span style={{ fontSize: '.85rem', opacity: .7 }}>Les utilisateurs apparaissent ici après inscription sur le site.</span>
              </div>
            )}
            {filtered.map(user => {
              const active = isActive(user.subscription);
              const days = daysLeft(user.subscription);
              return (
                <div key={user.id} style={{
                  background: 'white', borderRadius: 16, padding: '1.2rem 1.5rem',
                  border: `2px solid ${active ? '#A5D6A7' : '#E8D5F5'}`,
                  display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap',
                  boxShadow: '0 2px 12px rgba(107,45,139,.05)',
                }}>
                  {/* Avatar + info */}
                  <div style={{ flex: '1 1 200px', minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                      <div style={{
                        width: 38, height: 38, borderRadius: '50%',
                        background: 'linear-gradient(135deg,#6B2D8B,#9B4DC0)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: 'white', fontWeight: 900, fontSize: '1rem', flexShrink: 0,
                      }}>{(user.fullName !== '—' ? user.fullName : user.email)[0]?.toUpperCase() || '?'}</div>
                      <div>
                        <div style={{ fontWeight: 800, fontSize: '.95rem', color: '#1A0A2E' }}>{user.fullName}</div>
                        <div style={{ fontSize: '.78rem', color: '#9370B0', fontWeight: 600 }}>{user.email}</div>
                      </div>
                    </div>
                    <div style={{ fontSize: '.73rem', color: '#CCC', fontWeight: 600 }}>
                      Inscrit le {new Date(user.createdAt).toLocaleDateString('fr-FR')}
                    </div>
                  </div>

                  {/* Status badge */}
                  <div style={{ textAlign: 'center', flex: '0 0 auto' }}>
                    <div style={{
                      display: 'inline-flex', alignItems: 'center', gap: 6,
                      padding: '5px 14px', borderRadius: 50, fontWeight: 800, fontSize: '.78rem',
                      background: active ? '#D1FAE5' : user.subscription ? '#FEF3C7' : '#F3F4F6',
                      color: active ? '#065F46' : user.subscription ? '#92400E' : '#6B7280',
                    }}>
                      {active
                        ? `✅ Actif · ${days}j restants`
                        : user.subscription
                        ? `⏰ Expiré (${user.subscription.plan})`
                        : '🔒 Sans abonnement'}
                    </div>
                    {user.subscription?.expires_at && (
                      <div style={{ fontSize: '.72rem', color: '#BBB', marginTop: 4 }}>
                        Expire le {new Date(user.subscription.expires_at).toLocaleDateString('fr-FR')}
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: '0 0 auto', flexWrap: 'wrap' }}>
                    <select
                      value={selectedPlan[user.id] || 1}
                      onChange={e => setSelectedPlan(prev => ({ ...prev, [user.id]: parseInt(e.target.value) }))}
                      style={{
                        padding: '8px 10px', borderRadius: 8, border: '2px solid #E8D5F5',
                        fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: '.82rem',
                        color: '#6B2D8B', cursor: 'pointer', outline: 'none',
                      }}
                    >
                      {PLANS.map(p => <option key={p.months} value={p.months}>{p.label}</option>)}
                    </select>

                    <button
                      onClick={() => handleActivate(user.id, user.email)}
                      disabled={actionLoading === user.id}
                      style={{
                        padding: '8px 16px', borderRadius: 8, border: 'none',
                        background: '#6B2D8B', color: 'white',
                        fontFamily: "'Nunito', sans-serif", fontWeight: 800, fontSize: '.82rem',
                        cursor: actionLoading === user.id ? 'not-allowed' : 'pointer',
                        opacity: actionLoading === user.id ? .6 : 1,
                      }}
                    >
                      {actionLoading === user.id ? '⏳' : '✅ Activer'}
                    </button>

                    {active && (
                      <button
                        onClick={() => handleDeactivate(user.id, user.email)}
                        disabled={actionLoading === user.id}
                        style={{
                          padding: '8px 16px', borderRadius: 8,
                          border: '2px solid #EF4444', background: 'transparent',
                          color: '#EF4444', fontFamily: "'Nunito', sans-serif",
                          fontWeight: 800, fontSize: '.82rem',
                          cursor: actionLoading === user.id ? 'not-allowed' : 'pointer',
                        }}
                      >🚫 Désactiver</button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}