import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#menu',   label: 'Carta' },
    { href: '#origen', label: 'Origen' },
    { href: '#reservar', label: 'Reservar' },
    { href: '#contacto', label: 'Contacto' },
  ];

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      padding: '16px 5vw',
      background: scrolled ? 'rgba(28,18,10,0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(10px)' : 'none',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      transition: 'background 0.3s',
    }}>
      <a href="#" style={{ fontFamily: 'Fraunces, serif', fontSize: '1.4rem', color: '#fbf6ea', textDecoration: 'none' }}>
        ◐ Brújula Café
      </a>
      <div style={{ display: 'flex', gap: '2rem' }} className="nav-links">
        {links.map(l => (
          <a key={l.href} href={l.href} style={{ color: '#efe4c8', textDecoration: 'none', fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
