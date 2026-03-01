import React from 'react';

const Hero: React.FC = () => {
    return (
        <section style={{
            position: 'relative',
            height: '100vh',
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            padding: '0 5%',
            overflow: 'hidden',
            background: '#000'
        }}>
            {/* Background Image with Overlay */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundImage: 'url("/hero.png")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: 0.6,
                zIndex: 1
            }} />

            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(to right, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.1) 100%)',
                zIndex: 2
            }} />

            <div style={{
                position: 'relative',
                zIndex: 10,
                maxWidth: '800px'
            }}>
                <div style={{
                    display: 'inline-block',
                    padding: '0.4rem 0.8rem',
                    backgroundColor: 'rgba(0, 229, 255, 0.15)',
                    borderLeft: '4px solid var(--primary-blue)',
                    color: 'var(--primary-blue)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    marginBottom: '1.5rem'
                }}>
                    Revolutionizing Construction Logistics
                </div>

                <h1 style={{
                    fontSize: 'clamp(3rem, 8vw, 6rem)',
                    lineHeight: 0.9,
                    marginBottom: '2rem',
                    color: '#fff'
                }}>
                    EQUIP YOUR <br />
                    <span style={{ color: 'var(--primary-blue)' }}>SIDE QUESTS</span>
                </h1>

                <p style={{
                    fontSize: '1.1rem',
                    color: 'var(--text-dim)',
                    marginBottom: '3rem',
                    maxWidth: '500px',
                    fontWeight: 400
                }}>
                    High-performance tools and professional-grade materials for the modern builder. From DIY home upgrades to major contractor deployments.
                </p>

                <div style={{ display: 'flex', gap: '1.5rem' }}>
                    <button className="btn btn-primary" style={{ padding: '1.2rem 2.5rem', fontSize: '1rem' }}>
                        Browse Catalog
                    </button>
                    <button className="btn btn-outline" style={{ padding: '1.2rem 2.5rem', fontSize: '1rem' }}>
                        The Side Quest Path
                    </button>
                </div>
            </div>

            {/* Decorative Blueprint Lines */}
            <div style={{
                position: 'absolute',
                bottom: '5%',
                right: '5%',
                zIndex: 10,
                textAlign: 'right'
            }}>
                <div style={{ color: 'var(--text-dim)', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.2em' }}>
                    Est. Detour Logistics 2026
                </div>
                <div style={{ color: 'var(--primary-blue)', fontSize: '1.5rem', fontWeight: 900 }}>
                    001 // HQ
                </div>
            </div>
        </section>
    );
};

export default Hero;
