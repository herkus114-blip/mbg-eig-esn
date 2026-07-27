import { treasuryPortfolio, treasuryMarketplace } from '@/lib/mockData';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from 'recharts';
import { Wallet, TrendingUp, Coins, Percent, ArrowRight } from 'lucide-react';

function fmtMoney(v) {
  if (v >= 1e9) return `$${(v / 1e9).toFixed(2)}B`;
  if (v >= 1e6) return `$${(v / 1e6).toFixed(1)}M`;
  return `$${v.toLocaleString()}`;
}

export default function Treasury() {
  const tp = treasuryPortfolio;

  return (
    <div className="p-4 lg:p-6 space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold font-heading">Treasury Management</h1>
        <p className="text-sm text-muted-foreground">Portfolio Overview · RWA Marketplace · Investor Allocation</p>
      </div>

      {/* Portfolio summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Total Portfolio Value', value: fmtMoney(tp.totalValue), icon: Wallet, color: 'text-primary' },
          { label: 'Total Return (YTD)', value: `+${tp.totalReturn}%`, icon: TrendingUp, color: 'text-success' },
          { label: 'Average Yield', value: `${tp.averageYield}%`, icon: Percent, color: 'text-chart-4' },
          { label: 'Total Tokens Held', value: tp.totalTokens.toLocaleString(), icon: Coins, color: 'text-chart-5' },
        ].map((m) => (
          <div key={m.label} className="panel p-4">
            <div className="flex items-center justify-between mb-2">
              <m.icon className={`w-5 h-5 ${m.color}`} />
            </div>
            <div className={`text-2xl font-bold font-mono-data ${m.color}`}>{m.value}</div>
            <div className="text-xs text-muted-foreground mt-1">{m.label}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Allocation pie */}
        <div className="panel p-4">
          <h3 className="text-sm font-semibold mb-3">Asset Allocation</h3>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="50%" height={200}>
              <PieChart>
                <Pie
                  data={tp.assetAllocation}
                  dataKey="value"
                  nameKey="asset"
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                >
                  {tp.assetAllocation.map((entry, i) => (
                    <Cell key={i} fill={`hsl(${entry.color})`} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))', borderRadius: '0.5rem', fontSize: '11px' }}
                  formatter={(v) => fmtMoney(v)}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-1.5">
              {tp.assetAllocation.map((a) => (
                <div key={a.asset} className="flex items-center gap-2 text-xs">
                  <div className="w-3 h-3 rounded-sm shrink-0" style={{ background: `hsl(${a.color})` }} />
                  <span className="flex-1 truncate">{a.asset}</span>
                  <span className="font-mono-data text-muted-foreground">{a.percentage}%</span>
                  <span className="font-mono-data font-semibold w-16 text-right">{fmtMoney(a.value)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Monthly returns */}
        <div className="panel p-4">
          <h3 className="text-sm font-semibold mb-3">Monthly Returns</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={tp.monthlyReturns}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--grid-line))" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))', borderRadius: '0.5rem', fontSize: '11px' }}
                formatter={(v) => [`${v}%`, 'Return']}
              />
              <Bar dataKey="value" radius={[3, 3, 0, 0]}>
                {tp.monthlyReturns.map((d, i) => (
                  <Cell key={i} fill={d.value >= 0 ? 'hsl(var(--success))' : 'hsl(var(--destructive))'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Treasury Marketplace */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold">Treasury Marketplace — RWA For Sale</h3>
          <span className="text-[10px] text-muted-foreground font-mono-data">{treasuryMarketplace.length} listings</span>
        </div>
        <div className="panel overflow-hidden">
          <table className="w-full text-xs">
            <thead className="border-b border-border bg-muted/20">
              <tr className="text-muted-foreground">
                <th className="px-3 py-2 text-left font-medium">Asset</th>
                <th className="px-3 py-2 text-left font-medium">Type</th>
                <th className="px-3 py-2 text-left font-medium">Seller</th>
                <th className="px-3 py-2 text-right font-medium">Token Price</th>
                <th className="px-3 py-2 text-right font-medium">Tokens Avail.</th>
                <th className="px-3 py-2 text-right font-medium">Yield</th>
                <th className="px-3 py-2 text-right font-medium">Total Value</th>
                <th className="px-3 py-2 text-center font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {treasuryMarketplace.map((item, i) => (
                <tr key={i} className="border-b border-border/40 hover:bg-muted/20">
                  <td className="px-3 py-2.5 font-semibold">{item.name}</td>
                  <td className="px-3 py-2.5 text-muted-foreground">{item.type}</td>
                  <td className="px-3 py-2.5 text-muted-foreground">{item.seller}</td>
                  <td className="px-3 py-2.5 text-right font-mono-data">${item.price.toLocaleString()}</td>
                  <td className="px-3 py-2.5 text-right font-mono-data">{item.tokens.toLocaleString()}</td>
                  <td className="px-3 py-2.5 text-right font-mono-data text-success">{item.yield}%</td>
                  <td className="px-3 py-2.5 text-right font-mono-data font-semibold">{fmtMoney(item.price * item.tokens)}</td>
                  <td className="px-3 py-2.5 text-center">
                    <button className="px-3 py-1 rounded bg-primary/10 text-primary text-[10px] font-semibold hover:bg-primary/20 transition-colors inline-flex items-center gap-1">
                      Buy <ArrowRight className="w-3 h-3" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}