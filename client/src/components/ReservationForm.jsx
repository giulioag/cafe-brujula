import { useState } from 'react';
import { useReservation } from '../hooks/useReservation';

const inputStyle = {
  width: '100%', padding: '12px 16px', borderRadius: '6px',
  border: '1px solid rgba(42,28,18,0.2)', background: '#fbf6ea',
  fontFamily: 'inherit', fontSize: '0.95rem', color: '#2a1c12',
  outline: 'none', boxSizing: 'border-box',
};

export default function ReservationForm() {
  const { status, error, submit, reset } = useReservation();
  const [form, setForm] = useState({ name:'', email:'', phone:'', party_size:2, date:'', time:'', notes:'' });

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e) => { e.preventDefault(); submit(form); };

  if (status === 'success') return (
    <div style={{ textAlign: 'center', padding: '40px', color: '#fbf6ea' }}>
      <p style={{ fontSize: '2rem' }}>✓</p>
      <h3 style={{ fontFamily: 'Fraunces, serif', fontSize: '1.6rem', margin: '12px 0' }}>
        ¡Reserva recibida!
      </h3>
      <p style={{ color: '#c4a882', marginBottom: '24px' }}>Te confirmamos por email en breve.</p>
      <button onClick={reset} style={{ padding: '12px 28px', background: '#d98a3d', border: 'none', borderRadius: '30px', cursor: 'pointer', fontWeight: 600 }}>
        Nueva reserva
      </button>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '16px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <input style={inputStyle} placeholder="Tu nombre *" value={form.name} onChange={set('name')} required />
        <input style={inputStyle} type="email" placeholder="Email *" value={form.email} onChange={set('email')} required />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
        <input style={inputStyle} placeholder="Teléfono" value={form.phone} onChange={set('phone')} />
        <input style={inputStyle} type="date" value={form.date} onChange={set('date')} required min={new Date().toISOString().split('T')[0]} />
        <input style={inputStyle} type="time" value={form.time} onChange={set('time')} required min="07:30" max="19:30" />
      </div>
      <select style={inputStyle} value={form.party_size} onChange={set('party_size')}>
        {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} {n===1?'persona':'personas'}</option>)}
      </select>
      <textarea style={{...inputStyle, resize:'vertical', minHeight:'80px'}} placeholder="Notas o peticiones especiales" value={form.notes} onChange={set('notes')} />
      {error && <p style={{ color: '#e57373', fontSize: '0.85rem' }}>{error}</p>}
      <button type="submit" disabled={status==='loading'} style={{
        padding: '14px', background: '#d98a3d', color: '#1c120a', border: 'none',
        borderRadius: '30px', fontSize: '0.95rem', fontWeight: 600, cursor: 'pointer',
        opacity: status==='loading' ? 0.7 : 1,
      }}>
        {status === 'loading' ? 'Enviando…' : 'Confirmar reserva'}
      </button>
    </form>
  );
}
