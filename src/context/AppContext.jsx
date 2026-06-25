import React, { createContext, useContext, useState, useEffect } from 'react';
import { api, MOCK_PRODUCT } from '../api';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [product, setProduct] = useState(MOCK_PRODUCT);
  const [dealActivity, setDealActivity] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [walletCoins, setWalletCoins] = useState(500);

  // Seller-side state
  const [freeShipping, setFreeShipping] = useState(false);
  const [rewardMultiplier, setRewardMultiplier] = useState(1);
  const [activeBoosts, setActiveBoosts] = useState([]);

  useEffect(() => {
    api.getProduct().then(data => {
      setProduct(data);
      setIsLoading(false);
    });

    api.getDealStatus().then(data => {
      setDealActivity(data.recentActivity);
    });
  }, []);

  // --- Consumer Actions ---
  const handleSlash = async () => {
    try {
      const res = await api.slashPrice();
      if (res.success) {
        setProduct(prev => ({ ...prev, currentPrice: res.newPrice }));
        const coinsEarned = (Math.floor(Math.random() * 50) + 10) * rewardMultiplier;
        setWalletCoins(prev => prev + coinsEarned);
        addActivity('slash', 'You', res.amountSlashed);
        return { success: true, amountSlashed: res.amountSlashed, coinsEarned };
      }
    } catch (error) {
      console.error('Failed to slash price', error);
      return { success: false };
    }
  };

  const handleJoinDeal = async () => {
    try {
      const res = await api.joinDeal();
      if (res.success) {
        setProduct(prev => ({ ...prev, currentBuyers: res.newBuyerCount }));
        addActivity('join', 'You');
      }
    } catch (error) {
      console.error('Failed to join deal', error);
    }
  };

  // --- Seller Actions ---
  const setDealPrice = (newPrice) => {
    setProduct(prev => ({ ...prev, currentPrice: newPrice }));
    addActivity('slash', 'Seller', Math.abs(product.currentPrice - newPrice));
  };

  const activateFlashDiscount = () => {
    const discount = Math.round(product.currentPrice * 0.1);
    setProduct(prev => ({ ...prev, currentPrice: prev.currentPrice - discount }));
    setActiveBoosts(prev => [...prev.filter(b => b !== 'Flash Discount'), 'Flash Discount']);
    addActivity('slash', 'Flash Deal', discount);
  };

  const toggleFreeShipping = () => {
    setFreeShipping(prev => !prev);
    const next = !freeShipping;
    if (next) {
      setActiveBoosts(prev => [...prev, 'Free Shipping']);
    } else {
      setActiveBoosts(prev => prev.filter(b => b !== 'Free Shipping'));
    }
  };

  const toggleRewardMultiplier = () => {
    const next = rewardMultiplier === 1 ? 2 : 1;
    setRewardMultiplier(next);
    if (next === 2) {
      setActiveBoosts(prev => [...prev.filter(b => b !== '2x Rewards'), '2x Rewards']);
    } else {
      setActiveBoosts(prev => prev.filter(b => b !== '2x Rewards'));
    }
  };

  // --- Helpers ---
  const addActivity = (type, user, amount) => {
    const newItem = {
      id: `a${Date.now()}`,
      type,
      user,
      amount,
      time: 'Just now',
    };
    setDealActivity(prev => [newItem, ...prev].slice(0, 20));
  };

  return (
    <AppContext.Provider value={{
      product,
      dealActivity,
      isLoading,
      walletCoins,
      freeShipping,
      rewardMultiplier,
      activeBoosts,
      handleSlash,
      handleJoinDeal,
      setDealPrice,
      activateFlashDiscount,
      toggleFreeShipping,
      toggleRewardMultiplier,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
