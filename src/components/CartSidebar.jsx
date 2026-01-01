import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CartSidebar = () => {
    const { isCartOpen, toggleCart, items, updateQuantity, cartTotal } = useCart();
    const navigate = useNavigate();

    const handleCheckout = () => {
        toggleCart();
        navigate('/checkout');
    };

    if (!isCartOpen) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            right: 0,
            bottom: 0,
            width: '100%',
            zIndex: 1000,
            display: 'flex',
            justifyContent: 'flex-end',
        }}>
            {/* Backdrop */}
            <div
                onClick={toggleCart}
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0,0,0,0.6)',
                    backdropFilter: 'blur(4px)',
                    cursor: 'pointer'
                }}
            />

            {/* Sidebar Panel */}
            <div className="glass-panel" style={{
                width: '400px',
                height: '100%',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                borderRadius: '16px 0 0 16px',
                borderRight: 'none',
                background: 'rgba(15, 23, 42, 0.95)', // Slightly more opaque for readability
                animation: 'slideIn 0.3s ease-out'
            }}>
                <div style={{
                    padding: '24px',
                    borderBottom: '1px solid var(--glass-border)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: '600' }}>Your Cart</h2>
                    <button onClick={toggleCart} style={{ background: 'none', color: 'var(--color-text-muted)', fontSize: '1.5rem' }}>
                        ×
                    </button>
                </div>

                <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
                    {items.length === 0 ? (
                        <div style={{ textAlign: 'center', color: 'var(--color-text-muted)', marginTop: '40px' }}>
                            Your cart is empty.
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            {items.map(item => (
                                <div key={item.id} style={{ display: 'flex', gap: '16px' }}>
                                    <img src={item.image} alt={item.title} style={{ width: '80px', height: '80px', borderRadius: '8px', objectFit: 'cover' }} />
                                    <div style={{ flex: 1 }}>
                                        <h4 style={{ fontWeight: '600' }}>{item.title}</h4>
                                        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>{item.price}</p>

                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '8px' }}>
                                            <button
                                                onClick={() => updateQuantity(item.id, -1)}
                                                style={{
                                                    width: '24px', height: '24px',
                                                    borderRadius: '4px',
                                                    background: 'rgba(255,255,255,0.1)',
                                                    color: 'white'
                                                }}
                                            >-</button>
                                            <span style={{ fontSize: '0.9rem' }}>{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, 1)}
                                                style={{
                                                    width: '24px', height: '24px',
                                                    borderRadius: '4px',
                                                    background: 'rgba(255,255,255,0.1)',
                                                    color: 'white'
                                                }}
                                            >+</button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {items.length > 0 && (
                    <div style={{ padding: '24px', borderTop: '1px solid var(--glass-border)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', fontSize: '1.2rem', fontWeight: '600' }}>
                            <span>Total</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </div>
                        <button onClick={handleCheckout} className="btn-primary" style={{ width: '100%', padding: '16px' }}>
                            Checkout
                        </button>
                    </div>
                )}
            </div>
            <style>{`
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
        </div>
    );
};

export default CartSidebar;
