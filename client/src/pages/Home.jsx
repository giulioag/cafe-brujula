import { useState } from 'react';
import Navbar from '../components/Navbar';
import MenuCard from '../components/MenuCard';
import ReservationForm from '../components/ReservationForm';
import { useMenu } from '../hooks/useMenu';
import { contactAPI } from '../services/api';

const CATEGORIES = [
  { value: null,      label: 'Todo' },
  { value: 'espresso', label: 'Espresso' },
  { value: 'filtrado', label: 'Filtrado' },
  { value: 'frio',     label: 'Frío' },
  { value: 'food',     label: 'Comida' },
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState(null);
  const { items, loading, error } = useMenu(activeCategory);
  const [contact, setContact] = useState({ name:'', email:'', subject:'', message:'' });
  const [contactStatus, setContactStatus] = useState('idle');

  const handleContact = async (e) => {
    e.preventDefault();
    setContactStatus('loading');
    try {
      await contactAPI.send(contact);
      setContactStatus('success');
    } catch { setContactStatus('error'); }
  };

  return (
    <div style={{ fontFamily: 'Spline Sans, sans-serif', color: '#2a1c12', background: '#fbf6ea' }}>
      <Navbar />

      {/* HERO */}
      <section style={{ minHeight: '100vh', background: '#1c120a', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 5vw', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', right: '-10%', top: '10%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(217,138,61,0.4), transparent 70%)', borderRadius: '50%' }} />
        <p style={{ fontSize: '0.75rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#d98a3d', marginBottom: '16px' }}>Tostadores artesanales · desde 2014</p>
        <h1 style={{ fontFamily: 'Fraunces, serif', fontSize: 'clamp(3rem, 10vw, 8rem)', color: '#fbf6ea', lineHeight: 0.92, letterSpacing: '-0.03em', maxWidth: '12ch', marginBottom: '24px', position: 'relative', zIndex: 1 }}>
          El café que<br />encuentra<br /><em style={{ color: '#d98a3d' }}>el norte.</em>
        </h1>
        <p style={{ color: '#efe4c8', fontSize: '1rem', maxWidth: '42ch', marginBottom: '36px', position: 'relative', zIndex: 1 }}>
          Tostamos grano de origen único en pequeños lotes, a mano, cada mañana. Sin atajos.
        </p>
        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
          <a href="#menu" style={{ padding: '14px 30px', background: '#d98a3d', color: '#1c120a', borderRadius: '30px', textDecoration: 'none', fontWeight: 600 }}>Ver la carta</a>
          <a href="#reservar" style={{ padding: '14px 30px', border: '1px solid rgba(239,228,200,0.3)', color: '#efe4c8', borderRadius: '30px', textDecoration: 'none' }}>Reservar mesa</a>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" style={{ padding: 'clamp(60px, 10vw, 130px) 5vw' }}>
        <p style={{ fontSize: '0.75rem', letterSpacing: '0.28em', textTransform: 'uppercase', color: '#b9542f', marginBottom: '12px' }}>La carta</p>
        <h2 style={{ fontFamily: 'Fraunces, serif', fontSize: 'clamp(2rem, 4.5vw, 3.2rem)', marginBottom: '36px', letterSpacing: '-0.02em' }}>Para llevar o para quedarte</h2>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '40px' }}>
          {CATEGORIES.map(c => (
            <button key={c.label} onClick={() => setActiveCategory(c.value)} style={{
              padding: '8px 20px', borderRadius: '24px', border: '1px solid rgba(42,28,18,0.2)',
              background: activeCategory === c.value ? '#2a1c12' : 'transparent',
              color: activeCategory === c.value ? '#fbf6ea' : '#2a1c12',
              cursor: 'pointer', fontSize: '0.85rem', transition: 'all 0.2s',
            }}>{c.label}</button>
          ))}
        </div>
        {loading && <p style={{ color: '#7a6a55' }}>Cargando carta…</p>}
        {error   && <p style={{ color: '#e57373' }}>Error: {error}</p>}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '24px' }}>
          {items.map(item => <MenuCard key={item.id} item={item} />)}
        </div>
      </section>

      {/* RESERVATIONS */}
      <section id="reservar" style={{ padding: 'clamp(60px, 10vw, 130px) 5vw', background: '#2a1c12' }}>
        <p style={{ fontSize: '0.75rem', letterSpacing: '0.28em', textTransform: 'uppercase', color: '#d98a3d', marginBottom: '12px' }}>Reservas</p>
        <h2 style={{ fontFamily: 'Fraunces, serif', fontSize: 'clamp(2rem, 4.5vw, 3.2rem)', color: '#fbf6ea', marginBottom: '36px', letterSpacing: '-0.02em', maxWidth: '18ch' }}>
          Asegurate tu rincón favorito
        </h2>
        <div style={{ maxWidth: '600px' }}>
          <ReservationForm />
        </div>
      </section>

      {/* CONTACT */}
      <section id="contacto" style={{ padding: 'clamp(60px, 10vw, 130px) 5vw' }}>
        <h2 style={{ fontFamily: 'Fraunces, serif', fontSize: 'clamp(2rem, 4.5vw, 3.2rem)', marginBottom: '36px', letterSpacing: '-0.02em' }}>Escribinos</h2>
        {contactStatus === 'success' ? (
          <p style={{ color: '#3a8a5a', fontWeight: 500 }}>✓ Mensaje enviado. Te respondemos en 24h.</p>
        ) : (
          <form onSubmit={handleContact} style={{ display: 'grid', gap: '14px', maxWidth: '500px' }}>
            {[['name','Tu nombre'],['email','Email'],['subject','Asunto']].map(([k,p]) => (
              <input key={k} type={k==='email'?'email':'text'} placeholder={p} required={k!=='subject'}
                value={contact[k]} onChange={e => setContact(c => ({...c,[k]:e.target.value}))}
                style={{ padding:'12px 16px', borderRadius:'6px', border:'1px solid rgba(42,28,18,0.2)', background:'#fbf6ea', fontFamily:'inherit', fontSize:'0.95rem', color:'#2a1c12', outline:'none', width:'100%', boxSizing:'border-box' }}
              />
            ))}
            <textarea placeholder="Mensaje *" required value={contact.message}
              onChange={e => setContact(c => ({...c,message:e.target.value}))}
              style={{ padding:'12px 16px', borderRadius:'6px', border:'1px solid rgba(42,28,18,0.2)', background:'#fbf6ea', fontFamily:'inherit', fontSize:'0.95rem', color:'#2a1c12', outline:'none', width:'100%', boxSizing:'border-box', minHeight:'100px', resize:'vertical' }}
            />
            <button type="submit" disabled={contactStatus==='loading'} style={{ padding:'13px', background:'#2a1c12', color:'#fbf6ea', border:'none', borderRadius:'30px', cursor:'pointer', fontWeight:600, opacity:contactStatus==='loading'?0.7:1 }}>
              {contactStatus==='loading'?'Enviando…':'Enviar mensaje'}
            </button>
          </form>
        )}
      </section>

      <footer style={{ background: '#1c120a', color: '#7a6a55', padding: '40px 5vw', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', fontSize: '0.85rem', borderTop: '1px solid rgba(244,233,157,0.1)' }}>
        <span style={{ fontFamily: 'Fraunces, serif', color: '#fbf6ea', fontSize: '1.1rem' }}>◐ Brújula Café</span>
        <span>Calle del Tostadero 12 · Lun–Sáb 7:30–20h</span>
        <span>hola@brujulacafe.example</span>
      </footer>
    </div>
  );
}
