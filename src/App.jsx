import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import sofaImg from './assets/prod-sofa.png';
import lampImg from './assets/prod-lamp.png';
import purifierImg from './assets/prod-purifier.png';
import shelfImg from './assets/shelf.jpg';
import coffeeImg from './assets/coffee-machine.jpg';
import deskImg from './assets/desk.jpg';
import rackImg from './assets/rack.jpg';
import frameImg from './assets/frame.jpg';

const PRODUCTS = [
  { id: 1, title: 'Velvet Serenity Sofa', price: '$2,499', category: 'Living', image: sofaImg },
  { id: 2, title: 'Artisan Rotating Bookshelf', price: '$899', category: 'Storage', image: shelfImg },
  { id: 3, title: 'Barista Red Espresso', price: '$249', category: 'Appliances', image: coffeeImg },
  { id: 4, title: 'Lumina Arc Lamp', price: '$349', category: 'Lighting', image: lampImg },
  { id: 5, title: 'ErgoLift Standing Desk', price: '$599', category: 'Office', image: deskImg },
  { id: 6, title: 'PureAir Smart Link', price: '$599', category: 'Appliances', image: purifierImg },
  { id: 7, title: 'SpaceSaver Storage Rack', price: '$89', category: 'Bathroom', image: rackImg },
  { id: 8, title: 'Industrial Metal Frame', price: '$149', category: 'Bedroom', image: frameImg },

];

import { CartProvider } from './context/CartContext';
import CartSidebar from './components/CartSidebar';
import Checkout from './pages/Checkout';

import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';

function App() {
  return (
    <Router>
      <CartProvider>
        <div className="app-container">
          <Header />
          <CartSidebar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/checkout" element={<Checkout />} />
            </Routes>
          </main>

          <footer style={{
            background: 'var(--color-bg-surface)',
            padding: 'var(--space-lg) 0',
            textAlign: 'center',
            marginTop: 'var(--space-xl)',
            borderTop: '1px solid var(--color-border)'
          }}>
            <div className="container">
              <p style={{ color: 'var(--color-text-muted)' }}>© 2026 HAVEN Interiors. All rights reserved.</p>
            </div>
          </footer>
        </div>
      </CartProvider>
    </Router>
  );
}

const Home = () => (
  <>
    <Hero />
    <section className="container" style={{ marginTop: 'var(--space-xl)', marginBottom: 'var(--space-xl)' }}>
      <h2 className="text-gradient" style={{
        fontSize: '3rem',
        marginBottom: 'var(--space-md)',
        textAlign: 'center',
        fontWeight: '800'
      }}>
        Featured Collection
      </h2>
      <div className="grid-products">
        {PRODUCTS.map(product => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </section>
  </>
);

export default App;
