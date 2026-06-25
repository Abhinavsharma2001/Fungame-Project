import React from 'react';
import { MOCK_INTENT } from '../api';
import { Target, Eye, Heart, Clock } from 'lucide-react';

const IntentMap = () => {
  const intents = [
    { label: 'Ready to Buy', count: MOCK_INTENT.readyToBuy, icon: <Target color="var(--primary)" />, color: 'var(--primary)', bg: 'rgba(139, 92, 246, 0.1)' },
    { label: 'Wait for Better Price', count: MOCK_INTENT.waitingForBetterPrice, icon: <Clock color="var(--warning)" />, color: 'var(--warning)', bg: 'rgba(245, 158, 11, 0.1)' },
    { label: 'Watching', count: MOCK_INTENT.watching, icon: <Eye color="#3b82f6" />, color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.1)' },
    { label: 'Wishlisted', count: MOCK_INTENT.wishlisted, icon: <Heart color="var(--secondary)" />, color: 'var(--secondary)', bg: 'rgba(236, 72, 153, 0.1)' },
  ];

  return (
    <div className="glass-panel" style={{ padding: '2rem' }}>
      <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>Buyer Intent Map</h3>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
        {intents.map((item, idx) => (
          <div key={idx} style={{ background: 'var(--bg-card)', padding: '1.5rem', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '1rem', border: '1px solid var(--glass-border)' }}>
            <div className="flex-between">
              <div style={{ padding: '0.75rem', background: item.bg, borderRadius: '8px' }}>
                {item.icon}
              </div>
              <span style={{ fontSize: '2rem', fontWeight: '800', color: item.color }}>{item.count}</span>
            </div>
            <span style={{ color: 'var(--text-muted)', fontWeight: '500' }}>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IntentMap;
