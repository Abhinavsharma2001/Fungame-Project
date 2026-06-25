export const MOCK_PRODUCT = {
  id: 'p1',
  title: 'Next-Gen Wireless Headphones',
  images: [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
    'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80',
  ],
  basePrice: 2999,
  currentPrice: 1699,
  targetPrice: 1499,
  requiredBuyers: 1500,
  currentBuyers: 950,
  endTime: new Date(Date.now() + 1000 * 60 * 60 * 2), // 2 hours from now
};

export const MOCK_ACTIVITY = [
  { id: 'a1', type: 'join', user: 'Alex M.', time: 'Just now' },
  { id: 'a2', type: 'slash', user: 'Sarah K.', amount: 5, time: '1 min ago' },
  { id: 'a3', type: 'purchase', user: 'John D.', time: '2 mins ago' },
];

export const MOCK_INTENT = {
  readyToBuy: 450,
  waitingForBetterPrice: 800,
  watching: 1200,
  wishlisted: 2300
};

// Simulate network latency
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const api = {
  getProduct: async () => {
    await delay(500);
    return MOCK_PRODUCT;
  },
  getDealStatus: async () => {
    await delay(300);
    return {
      currentPrice: MOCK_PRODUCT.currentPrice,
      currentBuyers: MOCK_PRODUCT.currentBuyers,
      recentActivity: MOCK_ACTIVITY,
    };
  },
  joinDeal: async () => {
    await delay(600);
    MOCK_PRODUCT.currentBuyers += 1;
    return { success: true, newBuyerCount: MOCK_PRODUCT.currentBuyers };
  },
  slashPrice: async () => {
    await delay(400);
    const slashAmount = Math.floor(Math.random() * 10) + 1; // 1 to 10
    MOCK_PRODUCT.currentPrice -= slashAmount;
    return { success: true, newPrice: MOCK_PRODUCT.currentPrice, amountSlashed: slashAmount };
  },
  activateDeal: async (options) => {
    await delay(800);
    return { success: true, activated: options };
  }
};
