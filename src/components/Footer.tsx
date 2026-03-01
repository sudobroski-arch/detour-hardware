import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer style={{
            backgroundColor: 'var(--bg-secondary)',
            padding: '4rem 2rem',
            marginTop: '4rem',
            borderTop: '1px solid var(--border-color)'
        }}>
            <div className="container" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '3rem'
            }}>
                <div>
                    <div style={{
                        fontSize: '1.2rem',
                        fontWeight: 900,
                        color: 'var(--primary-blue)',
                        letterSpacing: '-0.05em',
                        marginBottom: '1.5rem'
                    }}>
                        DETOUR<span style={{ color: '#fff' }}>HARDWARE</span>
                    </div>
                    <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', maxWidth: '300px' }}>
                        Providing the tools and expertise for your next strategic "Side Quest". Quality gear for professionals and visionaries.
                    </p>
                </div>

                <div>
                    <h4 style={{ marginBottom: '1.5rem', fontSize: '0.9rem' }}>Quick Links</h4>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                        <li><a href="#" style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>E-Commerce Store</a></li>
                        <li><a href="#" style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>The Side Quest Path</a></li>
                        <li><a href="#" style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>Contractor Benefits</a></li>
                        <li><a href="#" style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>Loyalty Program</a></li>
                    </ul>
                </div>

                <div>
                    <h4 style={{ marginBottom: '1.5rem', fontSize: '0.9rem' }}>Support</h4>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                        <li><a href="#" style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>Customer Support</a></li>
                        <li><a href="#" style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>FAQ</a></li>
                        <li><a href="#" style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>Shipping Policy</a></li>
                    </ul>
                </div>

                <div>
                    <h4 style={{ marginBottom: '1.5rem', fontSize: '0.9rem' }}>Industrial HQ</h4>
                    <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem', marginBottom: '1rem' }}>
                        12 Industrial Way, Building 001<br />
                        Detour Logistics Hub, 2026
                    </p>
                    <div style={{
                        padding: '0.5rem',
                        border: '1px solid var(--border-color)',
                        display: 'inline-block',
                        fontSize: '0.7rem',
                        color: 'var(--primary-blue)',
                        textTransform: 'uppercase',
                        fontWeight: 700
                    }}>
                        Certified Contractor Hub
                    </div>
                </div>
            </div>

            <div className="container" style={{
                marginTop: '4rem',
                paddingTop: '2rem',
                borderTop: '1px solid var(--glass-border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1rem'
            }}>
                <div style={{ color: 'var(--text-dim)', fontSize: '0.75rem' }}>
                    © 2026 Detour Hardware Store. All Rights Reserved.
                </div>
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                    <a href="#" style={{ color: 'var(--text-dim)', fontSize: '0.75rem' }}>Privacy Policy</a>
                    <a href="#" style={{ color: 'var(--text-dim)', fontSize: '0.75rem' }}>Terms of Service</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
