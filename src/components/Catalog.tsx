import React, { useState } from 'react';
import ProductCard from './ProductCard';
import { products } from '../data/products';

type Category = 'All' | 'Tools' | 'Materials' | 'Side Quest';

const Catalog: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState<Category>('All');

    const filteredProducts = activeCategory === 'All'
        ? products
        : products.filter(p => p.category === activeCategory);

    const categories: Category[] = ['All', 'Tools', 'Materials', 'Side Quest'];

    return (
        <section id="catalog" style={{ padding: '8rem 2rem' }}>
            <div className="container">
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                    flexWrap: 'wrap',
                    gap: '2rem',
                    marginBottom: '4rem'
                }}>
                    <div>
                        <div style={{ color: 'var(--primary-blue)', fontSize: '0.8rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '1rem' }}>
                            Browse Logistics
                        </div>
                        <h2 style={{ fontSize: '2.5rem', maxWidth: '600px', lineHeight: '1.1' }}>
                            Premium Gear for <span style={{ color: 'var(--primary-blue)' }}>Innovation Leaders</span>
                        </h2>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                style={{
                                    fontSize: '0.8rem',
                                    fontWeight: 700,
                                    textTransform: 'uppercase',
                                    color: activeCategory === cat ? 'var(--primary-blue)' : 'var(--text-dim)',
                                    padding: '0.5rem 1rem',
                                    transition: 'var(--transition-smooth)',
                                    borderBottom: activeCategory === cat ? '2px solid var(--primary-blue)' : '2px solid transparent',
                                    marginBottom: '-0.6rem'
                                }}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Catalog;
