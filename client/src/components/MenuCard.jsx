export default function MenuCard({ item }) {
  const categoryLabels = { espresso: '☕', filtrado: '🫗', frio: '🧊', food: '🥐' };

  return (
    <div style={{
      background: '#fbf6ea', border: '1px solid rgba(42,28,18,0.1)',
      borderRadius: '8px', padding: '28px 24px',
      transition: 'transform 0.3s, box-shadow 0.3s',
      cursor: 'default',
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 16px 40px -16px rgba(42,28,18,0.25)'; }}
    onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
    >
      <span style={{ fontSize: '1.5rem' }}>{categoryLabels[item.category]}</span>
      <h3 style={{ fontFamily: 'Fraunces, serif', fontSize: '1.2rem', margin: '12px 0 4px', color: '#2a1c12' }}>
        {item.name}
      </h3>
      <p style={{ color: '#b9542f', fontWeight: 600, marginBottom: '10px' }}>
        {Number(item.price).toFixed(2)} €
      </p>
      <p style={{ color: '#7a6a55', fontSize: '0.9rem', lineHeight: 1.5 }}>{item.description}</p>
    </div>
  );
}
