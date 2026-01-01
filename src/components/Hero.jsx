import React from 'react';
import heroBg from '../assets/hero-furniture.png';

const Hero = () => {
    return (
        <section style={{
            position: 'relative',
            height: '85vh',
            width: '100%',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center'
        }}>
            {/* Background Image with Overlay */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundImage: `url(${heroBg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                zIndex: -1
            }} />
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(to bottom, rgba(18,18,18,0.4), rgba(18,18,18,0.95))',
                zIndex: -1
            }} />

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <h1 className="text-gradient" style={{
                    fontSize: '4.5rem',
                    fontWeight: '300',
                    marginBottom: 'var(--space-sm)',
                    lineHeight: 1.1,
                    letterSpacing: '-1px',
                    fontFamily: 'serif'
                }}>
                    Elevate Your <br /> <b>Living Space</b>
                </h1>
                <p style={{
                    fontSize: '1.2rem',
                    color: 'var(--color-text-muted)',
                    maxWidth: '500px',
                    margin: '0 auto var(--space-md)',
                    fontWeight: '300'
                }}>
                    Curated furniture and appliances for the modern sanctuary.
                    Timeless design meets uncompromising comfort.
                </p>
                <button className="btn-primary" style={{ fontSize: '1rem', padding: '1rem 3rem' }}>
                    Discover Collection
                </button>
            </div>
        </section>
    );
};

export default Hero;
