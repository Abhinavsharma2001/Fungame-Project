import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Zap, UserPlus, ShoppingBag } from 'lucide-react';

const LiveFeed = () => {
  const { dealActivity } = useAppContext();

  const getIcon = (type) => {
    switch(type) {
      case 'slash': return <Zap size={16} color="var(--accent)" />;
      case 'join': return <UserPlus size={16} color="var(--primary)" />;
      case 'purchase': return <ShoppingBag size={16} color="var(--secondary)" />;
      default: return null;
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%' }}>
      <h3 style={{ fontSize: '1.25rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>Live Deal Feed</h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', overflowY: 'auto' }}>
        {dealActivity.map(activity => (
          <div key={activity.id} style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '0.75rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', animation: 'fade-in 0.3s ease-out' }}>
            <div className="flex-center" style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--bg-card)' }}>
              {getIcon(activity.type)}
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: '0.9rem', fontWeight: '500' }}>
                <span style={{ color: 'var(--text-main)', marginRight: '0.5rem' }}>{activity.user}</span>
                <span style={{ color: 'var(--text-muted)' }}>
                  {activity.type === 'slash' && `slashed price by $${activity.amount}!`}
                  {activity.type === 'join' && 'joined the deal.'}
                  {activity.type === 'purchase' && 'secured the bag! 🛍️'}
                </span>
              </p>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{activity.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LiveFeed;
