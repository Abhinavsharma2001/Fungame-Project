import React from 'react';
import IntentMap from './IntentMap';
import ControlCenter from './ControlCenter';
import LiveFeed from './LiveFeed';
import { useAppContext } from '../context/AppContext';

const SellerView = () => {
  const { product } = useAppContext();

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.5fr', gap: '2rem' }}>
      
      {/* Left Column: Tools */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div className="glass-panel" style={{ padding: '1rem 2rem', borderLeft: '4px solid var(--warning)', background: 'linear-gradient(90deg, rgba(245, 158, 11, 0.1), transparent)' }}>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem', color: 'var(--warning)' }}>Deal Control Center</h1>
          <p style={{ color: 'var(--text-muted)' }}>AI-driven momentum tracking and deal activation studio.</p>
        </div>
        
        <ControlCenter />
        <IntentMap />
      </div>

      {/* Right Column: Analytics / Feed */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h3 style={{ fontSize: '1.25rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>Active Deal Status</h3>
          <div className="flex-between">
            <span style={{ color: 'var(--text-muted)' }}>Current Price</span>
            <span style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)' }}>${product.currentPrice}</span>
          </div>
          <div className="flex-between">
            <span style={{ color: 'var(--text-muted)' }}>Active Buyers in Pool</span>
            <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{product.currentBuyers}</span>
          </div>
        </div>
        
        <div style={{ flex: 1 }}>
          <LiveFeed />
        </div>
      </div>

    </div>
  );
};

export default SellerView;
