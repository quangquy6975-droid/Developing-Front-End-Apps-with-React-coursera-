import React, { useState } from 'react';
import ProductList from './ProductList';
import CartItem from './CartItem';
import AboutUs from './AboutUs';
import './App.css';

function App() {
  // 'landing' | 'plants' | 'cart'
  const [view, setView] = useState('landing');

  if (view === 'plants') return <ProductList view={view} onNavigate={setView} />;
  if (view === 'cart') return <CartItem view={view} onNavigate={setView} />;

  return (
    <div className="landing-page">
      <div className="landing-content">
        <div className="landing-hero">
          <h1>Paradise Nursery</h1>
          <p>Where green meets serenity. Healthy houseplants, delivered to your door.</p>
          <button className="get-started-button" onClick={() => setView('plants')}>
            Get Started
          </button>
        </div>
        <AboutUs />
      </div>
    </div>
  );
}

export default App;
