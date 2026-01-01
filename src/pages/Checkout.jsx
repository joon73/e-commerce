import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
    const { items, cartTotal } = useCart();
    const navigate = useNavigate();
    const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Success
    const [email, setEmail] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (step === 1) setStep(2);
        else if (step === 2) setStep(3);
    };

    if (step === 3) {
        return (
            <div className="container flex-center" style={{ minHeight: '60vh', flexDirection: 'column', textAlign: 'center' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
                <h2 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Order Confirmed!</h2>
                <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
                    Thank you for choosing HAVEN. Your order #82910 is being processed.
                    <br />
                    A confirmation email has been sent to <span style={{ color: 'var(--color-primary)' }}>{email}</span>.
                </p>
                <button onClick={() => navigate('/')} className="btn-primary">
                    Return Home
                </button>
            </div>
        );
    }

    return (
        <div className="container" style={{ marginTop: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: 'var(--space-md)' }}>Checkout</h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 'var(--space-md)' }}>
                {/* Form Section */}
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
                        <span style={{ color: step === 1 ? 'var(--color-primary)' : 'var(--color-text-muted)' }}>1. Shipping</span>
                        <span style={{ color: step === 2 ? 'var(--color-primary)' : 'var(--color-text-muted)' }}>2. Payment</span>
                    </div>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {step === 1 ? (
                            <>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <input type="text" placeholder="First Name" required style={inputStyle} />
                                    <input type="text" placeholder="Last Name" required style={inputStyle} />
                                </div>
                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    required
                                    style={inputStyle}
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                <input type="text" placeholder="Address" required style={inputStyle} />
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                                    <input type="text" placeholder="City" required style={inputStyle} />
                                    <input type="text" placeholder="State" required style={inputStyle} />
                                    <input type="text" placeholder="ZIP" required style={inputStyle} />
                                </div>
                                <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>
                                    Continue to Payment
                                </button>
                            </>
                        ) : (
                            <>
                                <div className="glass-panel" style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)' }}>
                                    Credit Card (Mock Payment)
                                </div>
                                <input type="text" placeholder="Card Number" required style={inputStyle} />
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <input type="text" placeholder="MM/YY" required style={inputStyle} />
                                    <input type="text" placeholder="CVC" required style={inputStyle} />
                                </div>
                                <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>
                                    Place Order (${cartTotal.toFixed(2)})
                                </button>
                                <button type="button" onClick={() => setStep(1)} style={{ background: 'none', color: 'var(--color-text-muted)', textDecoration: 'underline' }}>
                                    Back to Shipping
                                </button>
                            </>
                        )}
                    </form>
                </div>

                {/* Order Summary */}
                <div className="glass-panel" style={{ padding: '2rem', alignSelf: 'start' }}>
                    <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>Order Summary</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '300px', overflowY: 'auto' }}>
                        {items.map(item => (
                            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                                <span>{item.quantity}x {item.title}</span>
                                <span>{item.price}</span>
                            </div>
                        ))}
                    </div>
                    <div style={{ marginTop: '1.5rem', borderTop: '1px solid var(--glass-border)', paddingTop: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 'bold' }}>
                            <span>Total</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const inputStyle = {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid var(--color-border)',
    padding: '1rem',
    borderRadius: '4px',
    color: 'white',
    fontFamily: 'inherit',
    fontSize: '1rem',
    width: '100%',
    outline: 'none'
};

export default Checkout;
