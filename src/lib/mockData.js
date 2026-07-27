// ═══════════════════════════════════════════════════════════════
// MBG & EIG JV — Quantum Convergence Terminal · Mock Data Engine
// ═══════════════════════════════════════════════════════════════

export const forexPairs = [
    { symbol: 'EUR/USD', category: 'forex', bid: 1.0852, ask: 1.0854, spread: 0.2, change: 0.12, high: 1.0871, low: 1.0839, volume: '2.4B', digits: 4 },
    { symbol: 'GBP/USD', category: 'forex', bid: 1.2715, ask: 1.2717, spread: 0.2, change: -0.08, high: 1.2742, low: 1.2698, volume: '1.8B', digits: 4 },
    { symbol: 'USD/JPY', category: 'forex', bid: 149.32, ask: 149.34, spread: 0.2, change: 0.24, high: 149.58, low: 148.91, volume: '3.1B', digits: 2 },
    { symbol: 'AUD/USD', category: 'forex', bid: 0.6584, ask: 0.6586, spread: 0.2, change: -0.15, high: 0.6612, low: 0.6571, volume: '920M', digits: 4 },
    { symbol: 'USD/CHF', category: 'forex', bid: 0.8821, ask: 0.8823, spread: 0.2, change: 0.06, high: 0.8845, low: 0.8808, volume: '740M', digits: 4 },
    { symbol: 'USD/CAD', category: 'forex', bid: 1.3548, ask: 1.3550, spread: 0.2, change: -0.11, high: 1.3572, low: 1.3531, volume: '650M', digits: 4 },
    { symbol: 'NZD/USD', category: 'forex', bid: 0.6012, ask: 0.6014, spread: 0.2, change: 0.19, high: 0.6038, low: 0.5991, volume: '480M', digits: 4 },
    { symbol: 'EUR/GBP', category: 'forex', bid: 0.8534, ask: 0.8536, spread: 0.2, change: -0.03, high: 0.8551, low: 0.8522, volume: '520M', digits: 4 },
    { symbol: 'EUR/JPY', category: 'forex', bid: 162.04, ask: 162.07, spread: 0.3, change: 0.31, high: 162.45, low: 161.58, volume: '890M', digits: 2 },
    { symbol: 'GBP/JPY', category: 'forex', bid: 189.87, ask: 189.91, spread: 0.4, change: 0.42, high: 190.34, low: 189.21, volume: '610M', digits: 2 },
    { symbol: 'XAU/USD', category: 'forex', bid: 2034.50, ask: 2034.80, spread: 0.3, change: 0.87, high: 2041.20, low: 2028.40, volume: '1.2B', digits: 2 },
    { symbol: 'XAG/USD', category: 'forex', bid: 23.14, ask: 23.17, spread: 0.3, change: -0.32, high: 23.42, low: 22.98, volume: '340M', digits: 2 },
  ];
  
  export const stockInstruments = [
    { symbol: 'AAPL', name: 'Apple Inc.', category: 'stocks', bid: 178.42, ask: 178.45, spread: 0.03, change: 1.24, high: 179.80, low: 176.91, volume: '48.2M', digits: 2 },
    { symbol: 'MSFT', name: 'Microsoft Corp.', category: 'stocks', bid: 384.71, ask: 384.75, spread: 0.04, change: 2.81, high: 387.20, low: 381.45, volume: '22.1M', digits: 2 },
    { symbol: 'NVDA', name: 'NVIDIA Corp.', category: 'stocks', bid: 721.43, ask: 721.48, spread: 0.05, change: 12.47, high: 732.10, low: 708.22, volume: '38.9M', digits: 2 },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', category: 'stocks', bid: 142.68, ask: 142.71, spread: 0.03, change: -0.84, high: 143.92, low: 141.88, volume: '19.4M', digits: 2 },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', category: 'stocks', bid: 155.23, ask: 155.26, spread: 0.03, change: 0.91, high: 156.40, low: 154.12, volume: '31.7M', digits: 2 },
    { symbol: 'META', name: 'Meta Platforms', category: 'stocks', bid: 391.14, ask: 391.19, spread: 0.05, change: 4.62, high: 394.80, low: 386.51, volume: '14.2M', digits: 2 },
    { symbol: 'TSLA', name: 'Tesla Inc.', category: 'stocks', bid: 198.37, ask: 198.41, spread: 0.04, change: -3.18, high: 202.14, low: 197.22, volume: '52.8M', digits: 2 },
    { symbol: 'JPM', name: 'JPMorgan Chase', category: 'stocks', bid: 167.89, ask: 167.92, spread: 0.03, change: 0.74, high: 168.91, low: 166.88, volume: '8.3M', digits: 2 },
    { symbol: 'V', name: 'Visa Inc.', category: 'stocks', bid: 261.42, ask: 261.45, spread: 0.03, change: 1.12, high: 262.80, low: 259.91, volume: '6.1M', digits: 2 },
    { symbol: 'BRK.B', name: 'Berkshire Hathaway', category: 'stocks', bid: 342.18, ask: 342.22, spread: 0.04, change: 0.58, high: 343.50, low: 340.91, volume: '3.2M', digits: 2 },
  ];
  
  export const commodityInstruments = [
    { symbol: 'XAU/USD', name: 'Gold Spot', category: 'commodities', bid: 2034.50, ask: 2034.80, spread: 0.30, change: 0.87, high: 2041.20, low: 2028.40, volume: '1.2B', digits: 2 },
    { symbol: 'XAG/USD', name: 'Silver Spot', category: 'commodities', bid: 23.14, ask: 23.17, spread: 0.03, change: -0.32, high: 23.42, low: 22.98, volume: '340M', digits: 2 },
    { symbol: 'XPT/USD', name: 'Platinum Spot', category: 'commodities', bid: 928.40, ask: 928.70, spread: 0.30, change: 0.42, high: 934.10, low: 924.80, volume: '120M', digits: 2 },
    { symbol: 'XPD/USD', name: 'Palladium Spot', category: 'commodities', bid: 1042.30, ask: 1042.70, spread: 0.40, change: -1.24, high: 1058.40, low: 1038.20, volume: '88M', digits: 2 },
    { symbol: 'USOIL', name: 'WTI Crude Oil', category: 'commodities', bid: 72.41, ask: 72.44, spread: 0.03, change: 1.84, high: 73.12, low: 71.22, volume: '2.1B', digits: 2 },
    { symbol: 'UKOIL', name: 'Brent Crude Oil', category: 'commodities', bid: 77.28, ask: 77.31, spread: 0.03, change: 1.62, high: 78.04, low: 76.21, volume: '1.8B', digits: 2 },
    { symbol: 'NGAS', name: 'Natural Gas', category: 'commodities', bid: 2.84, ask: 2.85, spread: 0.01, change: -0.91, high: 2.91, low: 2.78, volume: '540M', digits: 2 },
    { symbol: 'COPPER', name: 'Copper Spot', category: 'commodities', bid: 3.842, ask: 3.845, spread: 0.003, change: 0.34, high: 3.871, low: 3.818, volume: '220M', digits: 3 },
    { symbol: 'WHEAT', name: 'Wheat Futures', category: 'commodities', bid: 584.25, ask: 584.50, spread: 0.25, change: -0.42, high: 591.40, low: 581.20, volume: '180M', digits: 2 },
    { symbol: 'CORN', name: 'Corn Futures', category: 'commodities', bid: 442.10, ask: 442.35, spread: 0.25, change: 0.18, high: 445.80, low: 440.12, volume: '140M', digits: 2 },
  ];
  
  export const allInstruments = [...forexPairs.slice(0, 10), ...stockInstruments, ...commodityInstruments];
  
  export function getInstruments(category) {
    if (category === 'forex') return forexPairs;
    if (category === 'stocks') return stockInstruments;
    if (category === 'commodities') return commodityInstruments;
    return allInstruments;
  }
  
  // Generate OHLC candle data for charts
  export function generateCandles(count = 60, basePrice = 1.0852, volatility = 0.0008) {
    const candles = [];
    let price = basePrice;
    for (let i = 0; i < count; i++) {
      const open = price;
      const change = (Math.random() - 0.48) * volatility * basePrice;
      const close = open + change;
      const high = Math.max(open, close) + Math.random() * volatility * basePrice * 0.5;
      const low = Math.min(open, close) - Math.random() * volatility * basePrice * 0.5;
      candles.push({ open, close, high, low, idx: i });
      price = close;
    }
    return candles;
  }
  
  // Open positions for the trading terminal
  export const openPositions = [
    { ticket: 50841237, symbol: 'EUR/USD', type: 'Buy', volume: 2.50, openPrice: 1.0841, currentPrice: 1.0852, sl: 1.0791, tp: 1.0891, profit: 275.00, swap: -2.40, time: '14:22:08' },
    { ticket: 50841238, symbol: 'XAU/USD', type: 'Sell', volume: 1.00, openPrice: 2038.20, currentPrice: 2034.50, sl: 2045.20, tp: 2028.20, profit: 370.00, swap: 0.00, time: '13:45:31' },
    { ticket: 50841239, symbol: 'NVDA', type: 'Buy', volume: 0.50, openPrice: 712.80, currentPrice: 721.43, sl: 695.00, tp: 740.00, profit: 431.50, swap: 0.00, time: '12:18:44' },
    { ticket: 50841240, symbol: 'GBP/JPY', type: 'Buy', volume: 1.00, openPrice: 189.21, currentPrice: 189.87, sl: 188.50, tp: 191.00, profit: 660.00, swap: -3.80, time: '11:52:17' },
    { ticket: 50841241, symbol: 'USOIL', type: 'Sell', volume: 3.00, openPrice: 73.12, currentPrice: 72.41, sl: 74.20, tp: 71.00, profit: 213.00, swap: 1.20, time: '10:34:09' },
    { ticket: 50841242, symbol: 'USD/JPY', type: 'Buy', volume: 1.50, openPrice: 148.91, currentPrice: 149.32, sl: 147.80, tp: 150.20, profit: 615.00, swap: -1.50, time: '09:48:22' },
    { ticket: 50841243, symbol: 'TSLA', type: 'Sell', volume: 0.80, openPrice: 202.14, currentPrice: 198.37, sl: 206.00, tp: 194.00, profit: 301.60, swap: 0.00, time: '09:12:55' },
  ];
  
  export const accountInfo = {
    balance: 12500000.00,
    equity: 12506466.80,
    margin: 842000.00,
    freeMargin: 11664666.80,
    marginLevel: 1484.12,
    currency: 'USD',
    leverage: '1:100',
    name: 'MBG-EIG JV Institutional Demo',
    number: '5084-9921-IM',
    server: 'MBG-EIG Quantum Server',
  };
  
  // ═══════════════════════════════════════════════════════════════
  // RWA ASSETS
  // ═══════════════════════════════════════════════════════════════
  
  export const rwaAssets = [
    {
      id: 'RWA-001',
      name: 'Singapore Logistics Hub',
      type: 'Industrial Real Estate',
      location: 'Singapore, SG',
      image: 'https://media.base44.com/images/public/6a66754cd30f70a6a45aa799/fc657ed9a_generated_a1196563.png',
      totalValue: 245000000,
      tokenPrice: 2450,
      tokensIssued: 100000,
      tokensSold: 68400,
      tokenizationProgress: 68.4,
      annualYield: 8.4,
      riskScore: 2.1,
      aiRating: 'Optimal Alpha',
      aiOpinion: 'Strong demand from Asian supply-chain rerouting. Forecast 12.4% growth over 18 months. Treasury liquidity shifts indicate sustained institutional interest.',
      forecast: '12.4% Growth (18M)',
      fractionalMin: 245,
      status: 'Tradable',
    },
    {
      id: 'RWA-002',
      name: 'Frankfurt Data Center',
      type: 'Digital Infrastructure',
      location: 'Frankfurt, DE',
      totalValue: 420000000,
      tokenPrice: 4200,
      tokensIssued: 100000,
      tokensSold: 82100,
      tokenizationProgress: 82.1,
      annualYield: 11.2,
      riskScore: 1.8,
      aiRating: 'Prime Allocation',
      aiOpinion: 'AI-driven compute demand creating structural undersupply. PUE optimization potential adds 15-20% to net operating income. Quantum-advised top-tier asset.',
      forecast: '15.8% Growth (24M)',
      fractionalMin: 420,
      status: 'Tradable',
    },
    {
      id: 'RWA-003',
      name: 'Dubai Solar Array',
      type: 'Renewable Energy',
      location: 'Dubai, UAE',
      totalValue: 180000000,
      tokenPrice: 1800,
      tokensIssued: 100000,
      tokensSold: 54200,
      tokenizationProgress: 54.2,
      annualYield: 9.1,
      riskScore: 2.4,
      aiRating: 'Strong Buy',
      aiOpinion: '25-year PPA with sovereign-backed offtaker. Irradiance stability and policy tailwinds support above-market yields. Moderate geopolitical risk priced in.',
      forecast: '10.2% Growth (12M)',
      fractionalMin: 180,
      status: 'Tradable',
    },
    {
      id: 'RWA-004',
      name: 'London Grade-A Office Tower',
      type: 'Commercial Real Estate',
      location: 'London, UK',
      totalValue: 680000000,
      tokenPrice: 6800,
      tokensIssued: 100000,
      tokensSold: 71800,
      tokenizationProgress: 71.8,
      annualYield: 6.8,
      riskScore: 2.8,
      aiRating: 'Stable Core',
      aiOpinion: 'Prime West End location with blue-chip tenant covenant. Hybrid-work headwinds partially offset by flight-to-quality. Long-duration income, low volatility.',
      forecast: '7.4% Growth (24M)',
      fractionalMin: 680,
      status: 'Tradable',
    },
    {
      id: 'RWA-005',
      name: 'Texas Lithium Extraction Plant',
      type: 'Strategic Minerals',
      location: 'Texas, US',
      totalValue: 320000000,
      tokenPrice: 3200,
      tokensIssued: 100000,
      tokensSold: 45900,
      tokenizationProgress: 45.9,
      annualYield: 14.5,
      riskScore: 3.2,
      aiRating: 'High Conviction',
      aiOpinion: 'Critical mineral supply for EV battery value chain. IRA tax credits enhance IRR by 300bps. Execution risk on DLE technology deployment is the key variable.',
      forecast: '22.1% Growth (36M)',
      fractionalMin: 320,
      status: 'Tradable',
    },
    {
      id: 'RWA-006',
      name: 'Panama Port Terminal',
      type: 'Trade Infrastructure',
      location: 'Panama City, PA',
      totalValue: 540000000,
      tokenPrice: 5400,
      tokensIssued: 100000,
      tokensSold: 61200,
      tokenizationProgress: 61.2,
      annualYield: 10.3,
      riskScore: 2.6,
      aiRating: 'Accretive',
      aiOpinion: 'Strategic chokepoint for Pacific-Atlantic trade. Throughput recovery and tariff reclassification drive upside. Canal water-level risk monitored via satellite telemetry.',
      forecast: '13.7% Growth (18M)',
      fractionalMin: 540,
      status: 'Tradable',
    },
  ];
  
  export const aiInsightData = {
    marketGrowthForecast: [
      { period: 'Q1 2026', growth: 4.2, confidence: 87 },
      { period: 'Q2 2026', growth: 6.8, confidence: 82 },
      { period: 'Q3 2026', growth: 9.1, confidence: 79 },
      { period: 'Q4 2026', growth: 11.4, confidence: 84 },
      { period: 'Q1 2027', growth: 13.2, confidence: 76 },
      { period: 'Q2 2027', growth: 15.8, confidence: 81 },
    ],
    quantumMetrics: {
      portfolioRiskIndex: 2.34,
      alphaGeneration: 4.7,
      sharpeRatio: 2.81,
      maxDrawdown: -6.2,
      var95: -1.8,
      correlationMatrix: 0.42,
      liquidityScore: 8.9,
      regimeProbability: 73,
    },
  };
  
  // ═══════════════════════════════════════════════════════════════
  // TREASURY
  // ═══════════════════════════════════════════════════════════════
  
  export const treasuryPortfolio = {
    totalValue: 184700000,
    totalReturn: 14.7,
    averageYield: 10.2,
    totalTokens: 24680,
    assetAllocation: [
      { asset: 'RWA Real Estate', value: 68400000, percentage: 37.0, color: 'var(--chart-1)' },
      { asset: 'RWA Infrastructure', value: 52100000, percentage: 28.2, color: 'var(--chart-2)' },
      { asset: 'Forex Positions', value: 31200000, percentage: 16.9, color: 'var(--chart-4)' },
      { asset: 'Commodity Positions', value: 18400000, percentage: 10.0, color: 'var(--chart-5)' },
      { asset: 'Stock Positions', value: 14600000, percentage: 7.9, color: 'var(--chart-3)' },
    ],
    monthlyReturns: [
      { month: 'Jan', value: 2.1 }, { month: 'Feb', value: 1.4 }, { month: 'Mar', value: 3.2 },
      { month: 'Apr', value: -0.8 }, { month: 'May', value: 1.9 }, { month: 'Jun', value: 2.7 },
      { month: 'Jul', value: 1.2 }, { month: 'Aug', value: 3.4 }, { month: 'Sep', value: 0.6 },
      { month: 'Oct', value: 2.8 }, { month: 'Nov', value: 1.7 }, { month: 'Dec', value: 2.3 },
    ],
  };
  
  export const treasuryMarketplace = [
    { name: 'Singapore Logistics Hub', price: 2450, tokens: 31600, yield: 8.4, type: 'Industrial', seller: 'ESN Capital' },
    { name: 'Frankfurt Data Center', price: 4200, tokens: 17900, yield: 11.2, type: 'Digital Infra', seller: 'Quantum Holdings' },
    { name: 'Dubai Solar Array', price: 1800, tokens: 45800, yield: 9.1, type: 'Renewable', seller: 'Sovereign Wealth JV' },
    { name: 'Texas Lithium Plant', price: 3200, tokens: 54100, yield: 14.5, type: 'Minerals', seller: 'EIG Strategic' },
    { name: 'Panama Port Terminal', price: 5400, tokens: 38800, yield: 10.3, type: 'Trade Infra', seller: 'Global Gateway Fund' },
    { name: 'London Office Tower', price: 6800, tokens: 28200, yield: 6.8, type: 'Commercial', seller: 'Crown Estate JV' },
  ];
  
  // ═══════════════════════════════════════════════════════════════
  // SETTLEMENT NETWORK
  // ═══════════════════════════════════════════════════════════════
  
  export const institutions = [
    { id: 'inst-1', name: 'UBS Zurich', type: 'Bank', location: 'Zurich, CH', lat: 47.37, lng: 8.54, balance: 4.82, role: 'Custodian' },
    { id: 'inst-2', name: 'DBS Singapore', type: 'Bank', location: 'Singapore, SG', lat: 1.35, lng: 103.82, balance: 3.14, role: 'Settlement' },
    { id: 'inst-3', name: 'Goldman Sachs NY', type: 'Investment Bank', location: 'New York, US', lat: 40.71, lng: -74.01, balance: 6.21, role: 'Market Maker' },
    { id: 'inst-4', name: 'HSBC London', type: 'Bank', location: 'London, UK', lat: 51.51, lng: -0.13, balance: 5.43, role: 'Custodian' },
    { id: 'inst-5', name: 'Mubadala Abu Dhabi', type: 'Sovereign Wealth', location: 'Abu Dhabi, UAE', lat: 24.45, lng: 54.38, balance: 8.91, role: 'Investor' },
    { id: 'inst-6', name: 'BlackRock', type: 'Asset Manager', location: 'New York, US', lat: 40.71, lng: -74.01, balance: 12.40, role: 'Investor' },
    { id: 'inst-7', name: 'JP Morgan Tokyo', type: 'Bank', location: 'Tokyo, JP', lat: 35.68, lng: 139.69, balance: 4.17, role: 'Settlement' },
    { id: 'inst-8', name: 'Credit Suisse Geneva', type: 'Bank', location: 'Geneva, CH', lat: 46.20, lng: 6.14, balance: 2.88, role: 'Custodian' },
    { id: 'inst-9', name: 'GIC Singapore', type: 'Sovereign Wealth', location: 'Singapore, SG', lat: 1.35, lng: 103.82, balance: 7.34, role: 'Investor' },
    { id: 'inst-10', name: 'Qatar Investment Authority', type: 'Sovereign Wealth', location: 'Doha, QA', lat: 25.29, lng: 51.21, balance: 6.72, role: 'Investor' },
  ];
  
  export const tokenFlows = [
    { from: 'inst-1', to: 'inst-2', amount: 24500000, asset: 'Singapore Logistics Hub', token: 'ESN_0x71a4', status: 'SUCCESS', time: '14:22:08' },
    { from: 'inst-5', to: 'inst-6', amount: 88000000, asset: 'Texas Lithium Plant', token: 'ESN_0x92f1', status: 'SUCCESS', time: '14:21:44' },
    { from: 'inst-3', to: 'inst-7', amount: 42000000, asset: 'Frankfurt Data Center', token: 'ESN_0x4c8b', status: 'SUCCESS', time: '14:20:31' },
    { from: 'inst-4', to: 'inst-9', amount: 31600000, asset: 'Panama Port Terminal', token: 'ESN_0x1d3e', status: 'PENDING', time: '14:19:17' },
    { from: 'inst-6', to: 'inst-5', amount: 154000000, asset: 'London Office Tower', token: 'ESN_0x8a2f', status: 'SUCCESS', time: '14:18:52' },
    { from: 'inst-10', to: 'inst-2', amount: 67200000, asset: 'Dubai Solar Array', token: 'ESN_0x5e7c', status: 'SUCCESS', time: '14:17:09' },
    { from: 'inst-8', to: 'inst-3', amount: 18900000, asset: 'Frankfurt Data Center', token: 'ESN_0x3b9d', status: 'SUCCESS', time: '14:16:33' },
    { from: 'inst-9', to: 'inst-4', amount: 42100000, asset: 'Singapore Logistics Hub', token: 'ESN_0x7f1a', status: 'PENDING', time: '14:15:48' },
  ];
  
  export const networkStats = {
    totalSettled: 1247000000,
    totalTokens: 8470000,
    activeInstitutions: 142,
    avgSettlementTime: '2.4s',
    networkUptime: 99.997,
    dailyVolume: 384000000,
    totalRWATokenized: 2840000000,
  };
  
  // ═══════════════════════════════════════════════════════════════
  // INVESTOR DEMO — ROADMAP & FINANCIALS
  // ═══════════════════════════════════════════════════════════════
  
  export const revenueStreams = [
    { name: 'Exchange Fees', icon: 'Repeat', y1: 3.2, y3: 18.0, y10: 120.0 },
    { name: 'Tokenisation', icon: 'Boxes', y1: 2.8, y3: 14.0, y10: 95.0 },
    { name: 'Custody', icon: 'ShieldCheck', y1: 1.4, y3: 8.0, y10: 55.0 },
    { name: 'Listing', icon: 'ListChecks', y1: 0.9, y3: 5.0, y10: 38.0 },
    { name: 'Settlement', icon: 'ArrowLeftRight', y1: 1.1, y3: 6.5, y10: 48.0 },
    { name: 'Treasury', icon: 'Landmark', y1: 1.8, y3: 9.0, y10: 72.0 },
    { name: 'Market Making', icon: 'Activity', y1: 2.4, y3: 12.0, y10: 85.0 },
    { name: 'Commodity Finance', icon: 'Coins', y1: 1.6, y3: 7.5, y10: 58.0 },
    { name: 'Institutional Brokerage', icon: 'Building2', y1: 2.8, y3: 14.0, y10: 129.0 },
  ];
  
  export const financialOutlook = [
    { period: 'Year 1', revenue: '12-20M', revenueMid: 16, profit: '4-8M', profitMid: 6 },
    { period: 'Year 3', revenue: '60-100M', revenueMid: 80, profit: '25-40M', profitMid: 32.5 },
    { period: 'Year 10', revenue: '350-700M', revenueMid: 525, profit: '160-320M', profitMid: 240 },
  ];
  
  export const roadmapMilestones = [
    { phase: 'Phase 1', title: 'JV Formation & Platform Launch', period: 'Q1-Q2 2026', items: ['MultiBank Group & EIG joint venture finalized', 'ESN Network infrastructure deployed', 'MT5 bridge integration live', 'First 3 RWA assets tokenized'] },
    { phase: 'Phase 2', title: 'Institutional Onboarding', period: 'Q3-Q4 2026', items: ['Tier-1 bank custody integration', 'Settlement network goes live across 12 jurisdictions', 'AI Quantum Intelligence engine v2.0', '$500M AUM threshold'] },
    { phase: 'Phase 3', title: 'Global RWA Marketplace', period: '2027', items: ['50+ tokenized infrastructure assets', 'Cross-border settlement in 40+ countries', 'Commodity finance module launched', '$2B tokenized RWA value'] },
    { phase: 'Phase 4', title: 'Quantum Convergence', period: '2028-2030', items: ['AI-driven autonomous portfolio management', 'Full MetaTrader 5 ↔ RWA tokenization loop', '$5B+ assets under management', 'Industry-standard RWA settlement layer'] },
    { phase: 'Phase 5', title: 'Market Dominance', period: '2030-2035', items: ['$10B+ total tokenized value', 'Global institutional standard for RWA', 'Regulatory framework leadership', '700M+ annual revenue trajectory'] },
  ];
  
  export const integrationFeatures = [
    { title: 'Unified Trading Interface', description: 'Trade forex, stocks, commodities, and tokenized RWA assets from a single MetaTrader 5 terminal with real-time settlement via ESN Network.' },
    { title: 'Instant Tokenization', description: 'Convert institutional positions into tradeable RWA tokens in under 3 seconds. Fractional ownership from $180 per token.' },
    { title: 'Quantum AI Risk Engine', description: 'Real-time risk scoring and alpha generation across all asset classes. Portfolio Sharpe ratio optimization and regime detection.' },
    { title: 'Global Settlement', description: '142 institutional nodes across 40+ jurisdictions. Average settlement time: 2.4 seconds. 99.997% network uptime.' },
    { title: 'Regulatory Compliance', description: 'Full KYC/AML integration, regulated custody, and compliant tokenization frameworks across all operating jurisdictions.' },
    { title: 'Commodity Finance Bridge', description: 'Direct pipeline from physical commodity exposure on MT5 to tokenized commodity-backed RWA positions on ESN Network.' },
  ];