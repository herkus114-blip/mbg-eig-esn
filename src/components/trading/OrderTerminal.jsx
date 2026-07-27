import { accountInfo, openPositions } from '@/lib/mockData';

function fmtMoney(v) {
  return v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function OrderTerminal({ positions = openPositions, account = accountInfo }) {
  const totalProfit = positions.reduce((sum, p) => sum + p.profit, 0);

  return (
    <div className="panel h-full flex flex-col overflow-hidden">
      {/* Account summary */}
      <div className="px-3 py-2 border-b border-border flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-3 text-[11px] font-mono-data">
          <span className="text-muted-foreground">Balance:</span>
          <span className="font-semibold">${fmtMoney(account.balance)}</span>
          <span className="text-muted-foreground">Equity:</span>
          <span className={`font-semibold ${totalProfit >= 0 ? 'text-success' : 'text-destructive'}`}>
            ${fmtMoney(account.equity)}
          </span>
          <span className="text-muted-foreground">Margin:</span>
          <span className="font-semibold">${fmtMoney(account.margin)}</span>
          <span className="text-muted-foreground">Free:</span>
          <span className="font-semibold">${fmtMoney(account.freeMargin)}</span>
          <span className="text-muted-foreground">Level:</span>
          <span className="font-semibold text-primary">{account.marginLevel.toFixed(2)}%</span>
        </div>
      </div>

      {/* Positions table */}
      <div className="flex-1 overflow-auto scrollbar-thin">
        <table className="w-full text-[11px] font-mono-data">
          <thead className="sticky top-0 bg-card border-b border-border">
            <tr className="text-muted-foreground">
              <th className="px-2 py-1.5 text-left">Ticket</th>
              <th className="px-2 py-1.5 text-left">Symbol</th>
              <th className="px-2 py-1.5 text-left">Type</th>
              <th className="px-2 py-1.5 text-right">Volume</th>
              <th className="px-2 py-1.5 text-right">Open</th>
              <th className="px-2 py-1.5 text-right">Current</th>
              <th className="px-2 py-1.5 text-right">S/L</th>
              <th className="px-2 py-1.5 text-right">T/P</th>
              <th className="px-2 py-1.5 text-right">Profit</th>
              <th className="px-2 py-1.5 text-right">Swap</th>
              <th className="px-2 py-1.5 text-right">Time</th>
            </tr>
          </thead>
          <tbody>
            {positions.map((p) => (
              <tr key={p.ticket} className="border-b border-border/40 hover:bg-muted/30">
                <td className="px-2 py-1 text-muted-foreground">{p.ticket}</td>
                <td className="px-2 py-1 font-semibold">{p.symbol}</td>
                <td className={`px-2 py-1 ${p.type === 'Buy' ? 'text-success' : 'text-destructive'}`}>{p.type}</td>
                <td className="px-2 py-1 text-right">{p.volume.toFixed(2)}</td>
                <td className="px-2 py-1 text-right">{p.openPrice.toFixed(4)}</td>
                <td className="px-2 py-1 text-right">{p.currentPrice.toFixed(4)}</td>
                <td className="px-2 py-1 text-right text-muted-foreground">{p.sl.toFixed(4)}</td>
                <td className="px-2 py-1 text-right text-muted-foreground">{p.tp.toFixed(4)}</td>
                <td className={`px-2 py-1 text-right font-semibold ${p.profit >= 0 ? 'text-success' : 'text-destructive'}`}>
                  {p.profit >= 0 ? '+' : ''}{fmtMoney(p.profit)}
                </td>
                <td className={`px-2 py-1 text-right ${p.swap >= 0 ? 'text-success' : 'text-destructive'}`}>
                  {p.swap >= 0 ? '+' : ''}{p.swap.toFixed(2)}
                </td>
                <td className="px-2 py-1 text-right text-muted-foreground">{p.time}</td>
              </tr>
            ))}
          </tbody>
          <tfoot className="border-t border-border bg-muted/20">
            <tr>
              <td colSpan={8} className="px-2 py-1.5 text-right text-muted-foreground">Total Floating P/L:</td>
              <td className={`px-2 py-1.5 text-right font-bold ${totalProfit >= 0 ? 'text-success' : 'text-destructive'}`}>
                {totalProfit >= 0 ? '+' : ''}${fmtMoney(totalProfit)}
              </td>
              <td colSpan={2}></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}