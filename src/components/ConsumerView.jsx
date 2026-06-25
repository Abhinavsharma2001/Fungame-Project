import React from 'react';
import ProductCard from './ProductCard';
import LiveFeed from './LiveFeed';
import { useAppContext } from '../context/AppContext';

const ConsumerView = () => {
  const { isLoading, product } = useAppContext();

  if (isLoading) {
    return (
      <div className="flex-center" style={{ height: '50vh' }}>
        <div className="skeleton" style={{ width: '100%', height: '400px' }}></div>
      </div>
    );
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div className="glass-panel" style={{ padding: '1rem 2rem', borderLeft: '4px solid var(--primary)', background: 'linear-gradient(90deg, rgba(139, 92, 246, 0.1), transparent)' }}>
          <h1 className="gradient-text" style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Deal Slash Arena ⚔️</h1>
          <p style={{ color: 'var(--text-muted)' }}>Only {product.requiredBuyers - product.currentBuyers} more buyers needed to unlock the golden price of ${product.targetPrice}!</p>
        </div>
        <ProductCard />
      </div>
      
      <div>
        <LiveFeed />
      </div>
    </div>
  );
};

export default ConsumerView;
