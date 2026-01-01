import React from 'react';

import { useCart } from '../context/CartContext';

const ProductCard = ({ id, image, title, price, category }) => {
    const { addItem } = useCart();

    const handleAdd = (e) => {
        e.stopPropagation();
        addItem({ id, image, title, price });
    };
    return (
        <div className="glass-panel" style={{
            padding: 'var(--space-sm)',
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--space-sm)',
            transition: 'transform 0.3s ease',
            cursor: 'pointer'
        }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
            <div style={{
                width: '100%',
                aspectRatio: '1',
                borderRadius: '12px',
                overflow: 'hidden',
                position: 'relative',
                background: 'rgba(255,255,255,0.02)'
            }}>
                <img src={image} alt={title} style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease'
                }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                />
                <div style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    background: 'var(--glass-bg)',
                    backdropFilter: 'blur(4px)',
                    padding: '4px 8px',
                    borderRadius: '20px',
                    fontSize: '0.8rem',
                    color: 'var(--color-primary-glow)'
                }}>
                    {category}
                </div>
            </div>

            <div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '4px' }}>{title}</h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)' }}>{price}</span>
                    <button
                        onClick={handleAdd}
                        style={{
                            background: 'var(--color-primary)',
                            color: 'white',
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.2rem'
                        }}>+</button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
