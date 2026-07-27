import { useMemo } from 'react';

export default function MarketWatch({ instruments, selected, onSelect }) {
  const sorted = useMemo(() => [...instruments], [instruments]);

  return (
    <div className="panel h-full flex flex-col overflow-hidden">
      <div className="px-3 py-2 border-b border-border flex items-center justify-between">
        <span className="text-xs font-semibold tracking-wide">Market Watch</span>
        <span className="text-[10px] text-muted-foreground font-mono-data">{instruments.length} symbols</span>
      </div>
      <div className="flex items-center px-3 py-1.5 border-b border-border text-[10px] font-mono-data text-muted-foreground">
        <span className="flex-1">Symbol</span>
        <span className="w-20 text-right">Bid</span>
        <span className="w-20 text-right">Ask</span>
        <span className="w-14 text-right">Chg%</span>
      </div>
      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {sorted.map((inst) => {
          const isActive = selected?.symbol === inst.symbol;
          const isUp = inst.change >= 0;
          return (
            <button
              key={inst.symbol}
              onClick={() => onSelect(inst)}
              className={`w-full flex items-center px-3 py-1.5 text-xs font-mono-data border-b border-border/50 transition-colors ${
                isActive ? 'bg-primary/10 glow-border' : 'hover:bg-muted/40'
              }`}
            >
              <span className="flex-1 text-left font-semibold truncate">{inst.symbol}</span>
              <span className={`w-20 text-right ${isUp ? 'text-success' : 'text-destructive'}`}>
                {inst.bid.toFixed(inst.digits)}
              </span>
              <span className={`w-20 text-right ${isUp ? 'text-success' : 'text-destructive'}`}>
                {inst.ask.toFixed(inst.digits)}
              </span>
              <span className={`w-14 text-right text-[10px] ${isUp ? 'text-success' : 'text-destructive'}`}>
                {isUp ? '+' : ''}{inst.change.toFixed(2)}%
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}