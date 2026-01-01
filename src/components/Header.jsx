import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Header = () => {
    const { cartCount, toggleCart } = useCart();
    return (
        <header style={{
            position: 'sticky',
            top: 0,
            zIndex: 100,
            padding: 'var(--space-sm) 0'
        }}>
            <div className="container glass-panel flex-center" style={{ justifyContent: 'space-between', padding: '1rem 2rem' }}>
                <Link to="/" className="text-decoration-none">
                    <div className="logo text-gradient" style={{ fontSize: '1.5rem', fontWeight: '800', letterSpacing: '2px' }}>
                        HAVEN
                    </div>
                </Link>

                <nav style={{ display: 'flex', gap: 'var(--space-md)' }}>
                    <a href="#" style={{ fontWeight: '500' }}>Shop</a>
                    <a href="#" style={{ fontWeight: '500' }}>New Arrivals</a>
                    <a href="#" style={{ fontWeight: '500' }}>Collections</a>
                </nav>

                <div className="actions" style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                    <button style={{ background: 'transparent', color: 'white' }}>
                        🔍
                    </button>
                    <button onClick={toggleCart} style={{ background: 'transparent', color: 'white', position: 'relative' }}>
                        🛒
                        {cartCount > 0 && (
                            <span style={{
                                position: 'absolute',
                                top: '-5px',
                                right: '-8px',
                                background: 'var(--color-primary)',
                                fontSize: '0.7rem',
                                padding: '2px 6px',
                                borderRadius: '10px'
                            }}>{cartCount}</span>
                        )}
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
