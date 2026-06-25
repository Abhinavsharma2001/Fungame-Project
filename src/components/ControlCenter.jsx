import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { TrendingDown, Zap, ShieldCheck, Activity, CheckCircle, Rocket } from 'lucide-react';

const ControlCenter = () => {
  const { 
    product, 
    setDealPrice, 
    activateFlashDiscount, 
    toggleFreeShipping, 
    toggleRewardMultiplier,
    freeShipping,
    rewardMultiplier,
    activeBoosts
  } = useAppContext();

  const [simulatedPrice, setSimulatedPrice] = useState(product.currentPrice);
  const [priceApplied, setPriceApplied] = useState(false);
  const projectedBuyers = Math.floor(product.currentBuyers + (product.basePrice - simulatedPrice) * 1.5);

  const handleApplyPrice = () => {
    setDealPrice(simulatedPrice);
    setPriceApplied(true);
    setTimeout(() => setPriceApplied(false), 2000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Active Boosts Banner */}
      {activeBoosts.length > 0 && (
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {activeBoosts.map((boost, i) => (
            <span key={i} style={{ padding: '0.4rem 0.8rem', borderRadius: '999px', background: 'rgba(16, 185, 129, 0.15)', color: 'var(--accent)', fontSize: '0.8rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <CheckCircle size={12} /> {boost} Active
            </span>
          ))}
        </div>
      )}

      {/* Unlock More Buyers Tool */}
      <div className="glass-panel" style={{ padding: '2rem' }}>
        <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
          <div>
            <h3 style={{ fontSize: '1.25rem' }}>Unlock More Buyers</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Simulate pricing impacts to maximize conversion</p>
          </div>
          <Activity color="var(--primary)" size={24} />
        </div>
        
        <div style={{ padding: '2rem', background: 'var(--bg-card)', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
          <div className="flex-between" style={{ marginBottom: '1rem' }}>
            <span>Simulate Price Point: <span style={{ fontWeight: 'bold', color: 'var(--primary)', fontSize: '1.25rem' }}>${simulatedPrice}</span></span>
            <span style={{ color: 'var(--accent)' }}>Projected Buyers: {projectedBuyers}</span>
          </div>
          <input 
            type="range" 
            min={product.targetPrice} 
            max={product.basePrice} 
            value={simulatedPrice}
            onChange={(e) => setSimulatedPrice(Number(e.target.value))}
            style={{ width: '100%', cursor: 'pointer', accentColor: 'var(--primary)' }}
          />
          <div className="flex-between" style={{ marginTop: '0.5rem', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
            <span>Target ${product.targetPrice}</span>
            <span>Base ${product.basePrice}</span>
          </div>

          {/* Apply Price Button */}
          <button 
            onClick={handleApplyPrice}
            style={{ 
              marginTop: '1.5rem', 
              width: '100%', 
              padding: '0.85rem', 
              borderRadius: '10px', 
              fontWeight: '600', 
              fontSize: '1rem',
              color: 'white',
              background: priceApplied 
                ? 'var(--accent)' 
                : 'linear-gradient(135deg, var(--primary), var(--secondary))',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
              transition: 'all 0.3s ease',
            }}
          >
            {priceApplied ? <><CheckCircle size={18}/> Price Applied!</> : <><Rocket size={18}/> Apply Price to Live Deal</>}
          </button>
        </div>
      </div>

      {/* Deal Booster Studio */}
      <div className="glass-panel" style={{ padding: '2rem' }}>
        <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Deal Booster Studio</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
          
          {/* Flash Discount */}
          <button 
            onClick={activateFlashDiscount}
            style={{ 
              padding: '1.5rem', 
              background: 'var(--bg-card)', 
              borderRadius: '12px', 
              border: '1px solid rgba(239, 68, 68, 0.3)', 
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem',
              transition: 'all 0.2s ease',
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <TrendingDown color="var(--danger)" size={32} />
            <span style={{ fontWeight: '600' }}>Flash Discount</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Drops price by 10%</span>
          </button>
          
          {/* Free Shipping Toggle */}
          <button 
            onClick={toggleFreeShipping}
            style={{ 
              padding: '1.5rem', 
              background: freeShipping ? 'rgba(16, 185, 129, 0.15)' : 'var(--bg-card)', 
              borderRadius: '12px', 
              border: freeShipping ? '2px solid var(--accent)' : '1px solid rgba(16, 185, 129, 0.3)', 
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem',
              transition: 'all 0.2s ease',
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <ShieldCheck color="var(--accent)" size={32} />
            <span style={{ fontWeight: '600' }}>{freeShipping ? '✓ Shipping On' : 'Free Shipping'}</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{freeShipping ? 'Click to disable' : 'Toggle free shipping'}</span>
          </button>
          
          {/* Reward Multiplier Toggle */}
          <button 
            onClick={toggleRewardMultiplier}
            style={{ 
              padding: '1.5rem', 
              background: rewardMultiplier === 2 ? 'rgba(139, 92, 246, 0.15)' : 'var(--bg-card)', 
              borderRadius: '12px', 
              border: rewardMultiplier === 2 ? '2px solid var(--primary)' : '1px solid rgba(139, 92, 246, 0.3)', 
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem',
              transition: 'all 0.2s ease',
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <Zap color="var(--primary)" size={32} />
            <span style={{ fontWeight: '600' }}>{rewardMultiplier === 2 ? '✓ 2x Active' : '2x Slash Rewards'}</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{rewardMultiplier === 2 ? 'Click to disable' : 'Double coin rewards'}</span>
          </button>

        </div>
      </div>

    </div>
  );
};

export default ControlCenter;
