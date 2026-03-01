import React from 'react';
import type { Product } from '../data/products';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
    product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const { addToCart } = useCart();

    return (
        <div className="glass" style={{
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            transition: 'var(--transition-smooth)',
            cursor: 'pointer',
            position: 'relative',
            overflow: 'hidden',
            border: '1px solid var(--glass-border)'
        }}>
            {/* Quest Tag Badge */}
            {product.category === 'Side Quest' && (
                <div style={{
                    position: 'absolute',
                    top: '1rem',
                    left: '1rem',
                    backgroundColor: 'var(--accent-blue)',
                    color: '#000',
                    fontSize: '0.65rem',
                    fontWeight: 900,
                    padding: '0.2rem 0.5rem',
                    textTransform: 'uppercase',
                    zIndex: 5,
                    borderRadius: '2px'
                }}>
                    SIDE QUEST
                </div>
            )}

            <div style={{
                height: '200px',
                width: '100%',
                backgroundColor: 'rgba(255,255,255,0.03)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '0.5rem'
            }}>
                {/* Image Placeholder - since we don't have actual images yet */}
                <div style={{ color: 'var(--text-dim)', fontSize: '0.8rem', textAlign: 'center' }}>
                    [ IMAGE: {product.name} ]
                </div>
            </div>

            <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                    {product.category} {product.questTag && `// ${product.questTag}`}
                </div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: '#fff' }}>{product.name}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', marginBottom: '1.5rem', height: '3rem', overflow: 'hidden' }}>
                    {product.description}
                </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 900, color: 'var(--primary-blue)' }}>
                    ${product.price.toFixed(2)}
                </div>
                <button
                    className="btn-primary"
                    style={{ padding: '0.5rem 1rem', fontSize: '0.75rem' }}
                    onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product);
                    }}
                >
                    Add to Cart
                </button>
            </div>

            {/* Hover Accent */}
            <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '0%',
                height: '2px',
                backgroundColor: 'var(--primary-blue)',
                transition: 'var(--transition-smooth)'
            }} className="hover-line" />

            <style>{`
                .glass:hover {
                    border-color: var(--primary-blue-dim);
                    transform: translateY(-5px);
                    box-shadow: 0 10px 30px rgba(0,0,0,0.5);
                }
                .glass:hover .hover-line {
                    width: 100%;
                }
            `}</style>
        </div>
    );
};

export default ProductCard;
