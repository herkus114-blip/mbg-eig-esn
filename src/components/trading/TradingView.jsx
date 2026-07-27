import { useState, useEffect, useRef } from 'react';
import MarketWatch from './MarketWatch';
import PriceChart from './PriceChart';
import OrderPanel from './OrderPanel';
import OrderTerminal from './OrderTerminal';
import { getInstruments, generateCandles } from '@/lib/mockData';

export default function TradingView({ category, title }) {
  const baseInstruments = useRef(getInstruments(category));
  const [instruments, setInstruments] = useState(baseInstruments.current);
  const [selected, setSelected] = useState(baseInstruments.current[0]);
  const [candles, setCandles] = useState(() => generateCandles(60, baseInstruments.current[0].bid, 0.008));

  // Live price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setInstruments((prev) =>
        prev.map((inst) => {
          const drift = (Math.random() - 0.5) * 0.0008;
          const newBid = inst.bid * (1 + drift);
          const newAsk = newBid + inst.spread * 0.0001 * inst.bid;
          const newChange = inst.change + drift * 100;
          return {
            ...inst,
            bid: newBid,
            ask: newAsk,
            change: Math.max(-5, Math.min(5, newChange)),
            high: Math.max(inst.high, newAsk),
            low: Math.min(inst.low, newBid),
          };
        })
      );
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  // Update selected instrument & chart when instruments change
  useEffect(() => {
    const updated = instruments.find((i) => i.symbol === selected?.symbol);
    if (updated && updated.bid !== selected.bid) {
      setSelected(updated);
      setCandles((prev) => {
        const next = [...prev.slice(1), { ...prev[prev.length - 1], close: updated.bid, high: Math.max(prev[prev.length - 1].high, updated.bid), low: Math.min(prev[prev.length - 1].low, updated.bid) }];
        return next;
      });
    }
  }, [instruments]); // eslint-disable-line

  const handleSelect = (inst) => {
    setSelected(inst);
    setCandles(generateCandles(60, inst.bid, 0.008));
  };

  return (
    <div className="h-full flex flex-col p-3 gap-3">
      {/* Top bar */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <h1 className="text-xl font-bold font-heading">{title}</h1>
          <p className="text-xs text-muted-foreground">MBG-EIG Quantum Server · Demo Account · Leverage 1:100</p>
        </div>
        <div className="flex items-center gap-2 text-[11px] font-mono-data">
          <span className="px-2 py-1 rounded bg-success/10 text-success">● LIVE PRICES</span>
          <span className="px-2 py-1 rounded bg-muted text-muted-foreground">SPREAD FROM 0.0</span>
          <span className="px-2 py-1 rounded bg-muted text-muted-foreground">EXEC: &lt;12ms</span>
        </div>
      </div>

      {/* Main grid */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[200px_1fr_220px] gap-3 min-h-0 auto-rows-[minmax(240px,1fr)] lg:auto-rows-fr">
        <MarketWatch instruments={instruments} selected={selected} onSelect={handleSelect} />
        <PriceChart instrument={selected} candles={candles} />
        <OrderPanel instrument={selected} />
      </div>

      {/* Terminal */}
      <div className="h-[200px] shrink-0">
        <OrderTerminal />
      </div>
    </div>
  );
}