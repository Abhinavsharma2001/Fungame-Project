import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { Users, Timer, Sparkles } from 'lucide-react';

const ProductCard = () => {
  const { product, handleSlash, handleJoinDeal, walletCoins } = useAppContext();
  const [isSlashing, setIsSlashing] = useState(false);
  const [rewardMsg, setRewardMsg] = useState(null);
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      const diff = new Date(product.endTime) - new Date();
      if (diff <= 0) {
        setTimeLeft('00:00:00');
        clearInterval(timer);
      } else {
        const h = Math.floor((diff / (1000 * 60 * 60)) % 24).toString().padStart(2, '0');
        const m = Math.floor((diff / 1000 / 60) % 60).toString().padStart(2, '0');
        const s = Math.floor((diff / 1000) % 60).toString().padStart(2, '0');
        setTimeLeft(`${h}:${m}:${s}`);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [product.endTime]);

  const onSlash = async () => {
    setIsSlashing(true);
    const res = await handleSlash();
    if (res?.success) {
      setRewardMsg(`-$${res.amountSlashed} & +${res.coinsEarned} Coins!`);
      setTimeout(() => setRewardMsg(null), 2500);
    }
    setTimeout(() => setIsSlashing(false), 400);
  };

  const progress = (product.currentBuyers / product.requiredBuyers) * 100;

  return (
    <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'relative' }}>
      
      <div className="flex-between">
        <h2 style={{ fontSize: '1.5rem' }}>{product.title}</h2>
        <div className="glass-panel flex-center" style={{ padding: '0.5rem 1rem', gap: '0.5rem', background: 'rgba(236, 72, 153, 0.1)' }}>
          <Sparkles size={16} color="var(--secondary)" />
          <span style={{ fontWeight: '600', color: 'var(--secondary)' }}>{walletCoins} Coins</span>
        </div>
      </div>

      <img 
        src={product.images[0]} 
        alt={product.title} 
        style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '12px' }} 
      />

      <div className="grid-cols-2">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <span style={{ color: 'var(--text-muted)' }}>Current Price</span>
          <div style={{ display: 'flex', alignItems: 'end', gap: '1rem' }}>
            <span style={{ fontSize: '3rem', fontWeight: '800', lineHeight: 1, color: 'var(--primary)' }}>
              ${product.currentPrice}
            </span>
            <span style={{ textDecoration: 'line-through', color: 'var(--text-muted)', fontSize: '1.25rem', marginBottom: '0.25rem' }}>
              ${product.basePrice}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'flex-end' }}>
          <span style={{ color: 'var(--text-muted)' }}>Ends In</span>
          <div className="flex-center" style={{ gap: '0.5rem', fontSize: '1.5rem', fontWeight: 'bold' }}>
            <Timer color="var(--warning)" />
            <span style={{ color: 'var(--warning)' }}>{timeLeft}</span>
          </div>
        </div>
      </div>

      <div>
        <div className="flex-between" style={{ marginBottom: '0.5rem' }}>
          <span className="flex-center" style={{ gap: '0.5rem' }}><Users size={16}/> {product.currentBuyers} Joined</span>
          <span>Target: {product.requiredBuyers} buyers for ${product.targetPrice}</span>
        </div>
        <div style={{ width: '100%', height: '8px', background: 'var(--bg-dark)', borderRadius: '4px', overflow: 'hidden' }}>
          <div style={{ width: `${progress}%`, height: '100%', background: 'linear-gradient(90deg, var(--primary), var(--secondary))', transition: 'width 0.5s ease-out' }}></div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
        <button 
          onClick={handleJoinDeal}
          style={{ flex: 1, padding: '1rem', background: 'var(--bg-card-hover)', color: 'white', borderRadius: '999px', fontWeight: '600', fontSize: '1.1rem' }}
        >
          Join Deal
        </button>
        <button 
          className={`btn-slash ${isSlashing ? 'slashing' : ''}`}
          onClick={onSlash}
          style={{ flex: 2 }}
        >
          🗡️ Slash Price
        </button>
      </div>

      {rewardMsg && (
        <div className="floating" style={{ position: 'absolute', bottom: '80px', right: '40px', background: 'var(--accent)', color: 'white', padding: '0.5rem 1rem', borderRadius: '8px', fontWeight: 'bold', boxShadow: '0 4px 12px rgba(16,185,129,0.3)' }}>
          {rewardMsg}
        </div>
      )}

    </div>
  );
};

export default ProductCard;
