import React from 'react';
import { useCart } from '../context/CartContext';

interface CartDrawerProps {
    onCheckout?: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ onCheckout }) => {
    const { cart, removeFromCart, updateQuantity, totalPrice, isCartOpen, setCartOpen } = useCart();

    if (!isCartOpen) return null;

    return (
        <>
            {/* Overlay */}
            <div
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    backdropFilter: 'blur(4px)',
                    zIndex: 2000
                }}
                onClick={() => setCartOpen(false)}
            />

            {/* Drawer */}
            <div className="glass" style={{
                position: 'fixed',
                top: 0,
                right: 0,
                width: '100%',
                maxWidth: '450px',
                height: '100vh',
                zIndex: 2001,
                display: 'flex',
                flexDirection: 'column',
                borderLeft: '1px solid var(--border-color)',
                boxShadow: '-10px 0 30px rgba(0,0,0,0.5)',
                animation: 'slideIn 0.3s ease-out'
            }}>
                <div style={{ padding: '2rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h2 style={{ fontSize: '1.2rem', margin: 0 }}>Logistics Hub / Cart</h2>
                    <button
                        onClick={() => setCartOpen(false)}
                        style={{ color: 'var(--text-dim)', fontSize: '1.5rem', fontWeight: 300 }}
                    >
                        ×
                    </button>
                </div>

                <div style={{ flex: 1, overflowY: 'auto', padding: '2rem' }}>
                    {cart.length === 0 ? (
                        <div style={{ textAlign: 'center', marginTop: '4rem', color: 'var(--text-dim)' }}>
                            Your manifest is empty.
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            {cart.map(item => (
                                <div key={item.id} style={{ display: 'flex', gap: '1rem', alignItems: 'start' }}>
                                    <div style={{ width: '80px', height: '80px', backgroundColor: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', color: 'var(--text-dim)' }}>
                                        [IMG]
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontSize: '0.7rem', color: 'var(--primary-blue)', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                                            {item.category}
                                        </div>
                                        <h4 style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: '#fff' }}>{item.name}</h4>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                            <div style={{ display: 'flex', border: '1px solid var(--border-color)', borderRadius: '2px' }}>
                                                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} style={{ padding: '0.2rem 0.5rem', color: 'var(--text-main)' }}>-</button>
                                                <span style={{ padding: '0.2rem 0.8rem', fontSize: '0.8rem', borderLeft: '1px solid var(--border-color)', borderRight: '1px solid var(--border-color)' }}>{item.quantity}</span>
                                                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={{ padding: '0.2rem 0.5rem', color: 'var(--text-main)' }}>+</button>
                                            </div>
                                            <button onClick={() => removeFromCart(item.id)} style={{ fontSize: '0.7rem', color: 'var(--text-dim)', textDecoration: 'underline' }}>Remove</button>
                                        </div>
                                    </div>
                                    <div style={{ textAlign: 'right', fontWeight: 700, color: 'var(--primary-blue)' }}>
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div style={{ padding: '2rem', borderTop: '1px solid var(--border-color)', backgroundColor: 'rgba(255,255,255,0.02)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <span style={{ color: 'var(--text-dim)', textTransform: 'uppercase', fontSize: '0.8rem' }}>Subtotal</span>
                        <span style={{ fontSize: '1.2rem', fontWeight: 900, color: 'var(--primary-blue)' }}>${totalPrice.toFixed(2)}</span>
                    </div>
                    <button
                        className="btn-primary"
                        style={{ width: '100%', padding: '1.2rem', fontSize: '1rem' }}
                        onClick={() => {
                            setCartOpen(false);
                            onCheckout?.();
                        }}
                    >
                        Initialize Checkout
                    </button>
                    <p style={{ fontSize: '0.65rem', color: 'var(--text-dim)', textAlign: 'center', marginTop: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Financing options available in next step
                    </p>
                </div>
            </div>

            <style>{`
                @keyframes slideIn {
                    from { transform: translateX(100%); }
                    to { transform: translateX(0); }
                }
            `}</style>
        </>
    );
};

export default CartDrawer;
