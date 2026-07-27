import { useState } from 'react';

export default function OrderPanel({ instrument }) {
  const [volume, setVolume] = useState('1.00');
  const isUp = instrument?.change >= 0;

  return (
    <div className="panel h-full flex flex-col overflow-hidden">
      <div className="px-3 py-2 border-b border-border">
        <span className="text-xs font-semibold tracking-wide">Order Entry</span>
      </div>

      <div className="p-3 space-y-3 flex-1 overflow-y-auto scrollbar-thin">
        <div>
          <label className="text-[10px] text-muted-foreground font-mono-data">SYMBOL</label>
          <div className="mt-1 px-2 py-1.5 rounded bg-muted/50 text-sm font-mono-data font-semibold">
            {instrument?.symbol}
          </div>
        </div>

        <div>
          <label className="text-[10px] text-muted-foreground font-mono-data">VOLUME (LOTS)</label>
          <input
            type="text"
            value={volume}
            onChange={(e) => setVolume(e.target.value)}
            className="mt-1 w-full px-2 py-1.5 rounded bg-muted/50 text-sm font-mono-data border border-border focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs font-mono-data">
          <div className="px-2 py-1.5 rounded bg-muted/30">
            <div className="text-[10px] text-muted-foreground">BID</div>
            <div className="text-destructive font-semibold">{instrument?.bid.toFixed(instrument?.digits)}</div>
          </div>
          <div className="px-2 py-1.5 rounded bg-muted/30">
            <div className="text-[10px] text-muted-foreground">ASK</div>
            <div className="text-success font-semibold">{instrument?.ask.toFixed(instrument?.digits)}</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs font-mono-data">
          <div className="px-2 py-1 rounded bg-muted/30">
            <div className="text-[10px] text-muted-foreground">STOP LOSS</div>
            <div className="font-semibold">{(instrument?.bid * 0.995).toFixed(instrument?.digits)}</div>
          </div>
          <div className="px-2 py-1 rounded bg-muted/30">
            <div className="text-[10px] text-muted-foreground">TAKE PROFIT</div>
            <div className="font-semibold">{(instrument?.ask * 1.005).toFixed(instrument?.digits)}</div>
          </div>
        </div>

        <div className="space-y-1.5 text-[11px] font-mono-data">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Required Margin</span>
            <span>$ {(parseFloat(volume || 0) * instrument?.bid * 1000).toLocaleString('en-US', { maximumFractionDigits: 0 })}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Contract Size</span>
            <span>100,000</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Leverage</span>
            <span>1:100</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Swap Long</span>
            <span className="text-destructive">-2.40</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Swap Short</span>
            <span className="text-success">+1.20</span>
          </div>
        </div>

        {/* Buy / Sell buttons */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button className="py-2.5 rounded-md bg-success text-success-foreground font-bold text-sm hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-success/50">
            <div className="text-[10px] font-normal opacity-80">SELL</div>
            <div className="font-mono-data">{instrument?.bid.toFixed(instrument?.digits)}</div>
          </button>
          <button className="py-2.5 rounded-md bg-destructive text-destructive-foreground font-bold text-sm hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-destructive/50">
            <div className="text-[10px] font-normal opacity-80">BUY</div>
            <div className="font-mono-data">{instrument?.ask.toFixed(instrument?.digits)}</div>
          </button>
        </div>
      </div>
    </div>
  );
}