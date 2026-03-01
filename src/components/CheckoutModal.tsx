import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

interface CheckoutModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
    const { totalPrice, clearCart } = useCart();
    const [step, setStep] = useState<'shipping' | 'payment' | 'success'>('shipping');

    if (!isOpen) return null;

    const handleNext = () => {
        if (step === 'shipping') setStep('payment');
        else if (step === 'payment') {
            setStep('success');
            setTimeout(() => {
                clearCart();
                onClose();
            }, 3000);
        }
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 3000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem'
        }}>
            {/* Overlay */}
            <div
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.9)',
                    backdropFilter: 'blur(8px)'
                }}
                onClick={onClose}
            />

            {/* Modal */}
            <div className="glass" style={{
                position: 'relative',
                width: '100%',
                maxWidth: '600px',
                padding: '3rem',
                border: '1px solid var(--primary-blue-dim)',
                boxShadow: '0 0 50px rgba(0,229,255,0.1)'
            }}>
                <div style={{ marginBottom: '2rem' }}>
                    <div style={{ color: 'var(--primary-blue)', fontSize: '0.7rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '0.5rem' }}>
                        Deployment / Segment 002
                    </div>
                    <h2 style={{ fontSize: '1.8rem', margin: 0 }}>
                        {step === 'shipping' && 'Initialize Logistics'}
                        {step === 'payment' && 'Verify Funding'}
                        {step === 'success' && 'Manifest Confirmed'}
                    </h2>
                </div>

                {step === 'shipping' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <input type="text" placeholder="FIRST NAME" className="industrial-input" />
                            <input type="text" placeholder="LAST NAME" className="industrial-input" />
                        </div>
                        <input type="text" placeholder="SITE ADDRESS / DEPLOYMENT LOCATION" className="industrial-input" />
                        <input type="email" placeholder="COMMUNICATION EMAIL" className="industrial-input" />
                        <button className="btn-primary" style={{ padding: '1.2rem', marginTop: '1rem' }} onClick={handleNext}>
                            Proceed to Funding
                        </button>
                    </div>
                )}

                {step === 'payment' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div className="glass" style={{ padding: '1.5rem', border: '1px dashed var(--border-color)', marginBottom: '1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <span style={{ color: 'var(--text-dim)', fontSize: '0.8rem' }}>Total Allocation</span>
                                <span style={{ color: 'var(--primary-blue)', fontWeight: 900 }}>${totalPrice.toFixed(2)}</span>
                            </div>
                            <div style={{ color: 'var(--accent-blue)', fontSize: '0.7rem', fontWeight: 700 }}>
                                0% FINANCING AVAILABLE FOR 24 MONTHS
                            </div>
                        </div>
                        <input type="text" placeholder="CREDIT CARD / DEPLOYMENT KEY" className="industrial-input" />
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <input type="text" placeholder="MM / YY" className="industrial-input" />
                            <input type="text" placeholder="SEC" className="industrial-input" />
                        </div>
                        <button className="btn-primary" style={{ padding: '1.2rem', marginTop: '1rem' }} onClick={handleNext}>
                            Authorize Manifest
                        </button>
                    </div>
                )}

                {step === 'success' && (
                    <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                        <div style={{ fontSize: '4rem', color: 'var(--primary-blue)', marginBottom: '1.5rem' }}>✓</div>
                        <h3 style={{ marginBottom: '1rem' }}>Securement Complete</h3>
                        <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>
                            Your equipment manifest has been authorized. <br />
                            Logistics hub 001 is preparing your deployment.
                        </p>
                    </div>
                )}

                <style>{`
                    .industrial-input {
                        background: rgba(255,255,255,0.03);
                        border: 1px solid var(--border-color);
                        padding: 1rem;
                        color: #fff;
                        font-family: inherit;
                        font-size: 0.8rem;
                        text-transform: uppercase;
                        letter-spacing: 0.05em;
                        outline: none;
                        transition: var(--transition-smooth);
                    }
                    .industrial-input:focus {
                        border-color: var(--primary-blue);
                        background: rgba(255,255,255,0.05);
                    }
                `}</style>
            </div>
        </div>
    );
};

export default CheckoutModal;
