import { useMemo } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine
} from 'recharts';

export default function PriceChart({ instrument, candles }) {
  const data = useMemo(
    () => candles.map((c, i) => ({ idx: i, price: c.close, high: c.high, low: c.low })),
    [candles]
  );

  const prices = data.map((d) => d.price);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const padding = (max - min) * 0.15 || 0.001;
  const current = prices[prices.length - 1];
  const isUp = instrument?.change >= 0;

  return (
    <div className="panel h-full flex flex-col overflow-hidden">
      {/* Header */}
      <div className="px-4 py-2 border-b border-border flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-3">
          <span className="text-lg font-bold font-heading">{instrument?.symbol}</span>
          <span className="text-xs text-muted-foreground">{instrument?.name || instrument?.category}</span>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono-data">
          <div>
            <span className="text-muted-foreground">H </span>
            <span className="text-success">{instrument?.high.toFixed(instrument?.digits)}</span>
          </div>
          <div>
            <span className="text-muted-foreground">L </span>
            <span className="text-destructive">{instrument?.low.toFixed(instrument?.digits)}</span>
          </div>
          <div className={`px-2 py-0.5 rounded ${isUp ? 'bg-success/15 text-success' : 'bg-destructive/15 text-destructive'}`}>
            {isUp ? '+' : ''}{instrument?.change.toFixed(2)}%
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="flex-1 p-2 grid-bg">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={isUp ? 'hsl(var(--success))' : 'hsl(var(--destructive))'} stopOpacity={0.35} />
                <stop offset="100%" stopColor={isUp ? 'hsl(var(--success))' : 'hsl(var(--destructive))'} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--grid-line))" />
            <XAxis dataKey="idx" hide />
            <YAxis
              domain={[min - padding, max + padding]}
              orientation="right"
              tickFormatter={(v) => Number(v).toFixed(instrument?.digits)}
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10, fontFamily: 'JetBrains Mono' }}
              axisLine={false}
              tickLine={false}
              width={60}
            />
            <Tooltip
              contentStyle={{
                background: 'hsl(var(--popover))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '0.5rem',
                fontSize: '11px',
                fontFamily: 'JetBrains Mono',
              }}
              labelFormatter={(v) => `T-${60 - v}`}
              formatter={(v) => [Number(v).toFixed(instrument?.digits), 'Price']}
            />
            <ReferenceLine y={current} stroke="hsl(var(--primary))" strokeDasharray="2 2" strokeOpacity={0.5} />
            <Area
              type="monotone"
              dataKey="price"
              stroke={isUp ? 'hsl(var(--success))' : 'hsl(var(--destructive))'}
              strokeWidth={1.5}
              fill="url(#priceGradient)"
              animationDuration={300}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Price bar */}
      <div className="px-4 py-1.5 border-t border-border flex items-center justify-between">
        <span className="text-[10px] text-muted-foreground font-mono-data">VOL: {instrument?.volume}</span>
        <span className={`text-sm font-bold font-mono-data ${isUp ? 'text-success' : 'text-destructive'}`}>
          {current?.toFixed(instrument?.digits)}
        </span>
        <span className="text-[10px] text-muted-foreground font-mono-data">SPREAD: {instrument?.spread?.toFixed(1)}</span>
      </div>
    </div>
  );
}