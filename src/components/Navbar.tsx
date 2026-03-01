import React from 'react';
import { useCart } from '../context/CartContext';

const Navbar: React.FC = () => {
  const { totalItems, setCartOpen } = useCart();

  return (
    <nav className="glass" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      height: '80px',
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
      padding: '0 2rem',
      justifyContent: 'space-between'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{
          fontSize: '1.5rem',
          fontWeight: 900,
          color: 'var(--primary-blue)',
          letterSpacing: '-0.05em'
        }}>
          DETOUR<span style={{ color: '#fff' }}>HARDWARE</span>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '2.5rem' }}>
        <a href="#catalog" style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Shop</a>
        <a href="#" style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Side Quests</a>
        <a href="#" style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Pro Portal</a>
      </div>

      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
        <button className="btn-outline" style={{ padding: '0.5rem 1rem' }}>Search</button>
        <div style={{ position: 'relative' }}>
          <button
            className="btn-primary"
            style={{ padding: '0.5rem 1.2rem' }}
            onClick={() => setCartOpen(true)}
          >
            Cart ({totalItems})
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
