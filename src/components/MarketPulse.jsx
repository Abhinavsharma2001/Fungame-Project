import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Activity, Users, Target } from 'lucide-react';

const MarketPulse = () => {
  const { product } = useAppContext();
  const remaining = product.requiredBuyers - product.currentBuyers;
  
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      <div className="glass-panel" style={{ padding: '1rem 2rem', borderLeft: '4px solid var(--accent)', background: 'linear-gradient(90deg, rgba(16, 185, 129, 0.1), transparent)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <Activity color="var(--accent)" size={32} />
        <div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem', color: 'var(--accent)' }}>Market Pulse Live</h1>
          <p style={{ color: 'var(--text-muted)' }}>Real-time synoptics of the deal arena from both spectrums.</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        
        {/* Consumer View Point */}
        <div className="glass-panel pulse-sub" style={{ padding: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '1.5rem', border: '1px solid rgba(139, 92, 246, 0.4)' }}>
          <div style={{ padding: '1rem', background: 'rgba(139, 92, 246, 0.1)', borderRadius: '50%' }}>
            <Users color="var(--primary)" size={48} />
          </div>
          <h2 style={{ fontSize: '2rem', color: 'var(--primary)' }}>Consumer Lens</h2>
          <p style={{ fontSize: '1.5rem', lineHeight: '1.4' }}>
            "Only <span style={{ fontWeight: 'bold', fontSize: '2rem', color: 'white' }}>{remaining}</span> more people needed to unlock <span style={{ fontWeight: 'bold', color: 'var(--accent)' }}>${product.targetPrice}</span>!"
          </p>
        </div>

        {/* Seller View Point */}
        <div className="glass-panel pulse-sub" style={{ padding: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '1.5rem', border: '1px solid rgba(245, 158, 11, 0.4)' }}>
          <div style={{ padding: '1rem', background: 'rgba(245, 158, 11, 0.1)', borderRadius: '50%' }}>
            <Target color="var(--warning)" size={48} />
          </div>
          <h2 style={{ fontSize: '2rem', color: 'var(--warning)' }}>Seller Lens</h2>
          <p style={{ fontSize: '1.5rem', lineHeight: '1.4' }}>
            "Demand at <span style={{ fontWeight: 'bold', color: 'var(--accent)' }}>${product.currentPrice}</span> has reached <span style={{ fontWeight: 'bold', fontSize: '2rem', color: 'white' }}>{product.currentBuyers}</span> buyers."
          </p>
        </div>

      </div>

    </div>
  );
};

export default MarketPulse;
