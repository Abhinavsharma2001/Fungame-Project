import React, { useState } from 'react';
import ConsumerView from './components/ConsumerView';
import SellerView from './components/SellerView';
import MarketPulse from './components/MarketPulse';

function App() {
  const [view, setView] = useState('consumer');

  return (
    <div className="app-container">
      <nav style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', padding: '1rem', background: 'var(--glass-bg)', borderRadius: '12px' }}>
        <button 
          onClick={() => setView('consumer')}
          style={{ padding: '0.5rem 1rem', borderRadius: '8px', background: view === 'consumer' ? 'var(--primary)' : 'transparent', color: 'white' }}
        >
          Consumer View
        </button>
        <button 
          onClick={() => setView('seller')}
          style={{ padding: '0.5rem 1rem', borderRadius: '8px', background: view === 'seller' ? 'var(--primary)' : 'transparent', color: 'white' }}
        >
          Seller View
        </button>
        <button 
          onClick={() => setView('market_pulse')}
          style={{ padding: '0.5rem 1rem', borderRadius: '8px', background: view === 'market_pulse' ? 'var(--primary)' : 'transparent', color: 'white' }}
        >
          Market Pulse Live
        </button>
      </nav>
      
      <main>
        {view === 'consumer' && <ConsumerView />}
        {view === 'seller' && <SellerView />}
        {view === 'market_pulse' && <MarketPulse />}
      </main>
    </div>
  );
}

export default App;
