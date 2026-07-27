import { useState, useEffect, useMemo } from 'react';
import { institutions, tokenFlows, networkStats } from '@/lib/mockData';
import { Activity, Building2, Zap, Clock, Server, DollarSign } from 'lucide-react';

// Equirectangular projection to SVG viewBox 1000x500
function project(lat, lng) {
  const x = ((lng + 180) / 360) * 1000;
  const y = ((90 - lat) / 180) * 500;
  return { x, y };
}

// Generate a curved path between two points
function curvedPath(x1, y1, x2, y2) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.sqrt(dx * dx + dy * dy);
  const offset = Math.min(dist * 0.2, 60);
  // Curve upward
  const cx = mx;
  const cy = my - offset;
  return `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
}

function fmtMoney(v) {
  if (v >= 1e9) return `$${(v / 1e9).toFixed(2)}B`;
  if (v >= 1e6) return `$${(v / 1e6).toFixed(1)}M`;
  return `$${v.toLocaleString()}`;
}

// Live feed items
function generateFeedItem() {
  const types = ['TOKENIZE', 'SETTLE', 'TRANSFER', 'FRACTIONALIZE'];
  const assets = ['Singapore Logistics Hub', 'Frankfurt Data Center', 'Dubai Solar Array', 'London Office Tower', 'Texas Lithium Plant', 'Panama Port Terminal'];
  const tokens = ['ESN_0x71a4', 'ESN_0x92f1', 'ESN_0x4c8b', 'ESN_0x1d3e', 'ESN_0x8a2f', 'ESN_0x5e7c', 'ESN_0x3b9d', 'ESN_0x7f1a'];
  const statuses = ['SUCCESS', 'SUCCESS', 'SUCCESS', 'PENDING'];
  return {
    type: types[Math.floor(Math.random() * types.length)],
    asset: assets[Math.floor(Math.random() * assets.length)],
    token: tokens[Math.floor(Math.random() * tokens.length)],
    amount: (Math.random() * 200 + 5).toFixed(1),
    status: statuses[Math.floor(Math.random() * statuses.length)],
    time: new Date().toLocaleTimeString('en-US', { hour12: false }),
  };
}

export default function SettlementNetwork() {
  const [feed, setFeed] = useState(
    tokenFlows.map((f) => ({
      type: 'TOKENIZE',
      asset: f.asset,
      token: f.token,
      amount: (f.amount / 1e6).toFixed(1),
      status: f.status,
      time: f.time,
    }))
  );

  // Live feed updates
  useEffect(() => {
    const interval = setInterval(() => {
      setFeed((prev) => [generateFeedItem(), ...prev].slice(0, 12));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // Build institution lookup
  const instMap = useMemo(() => {
    const m = {};
    institutions.forEach((i) => (m[i.id] = i));
    return m;
  }, []);

  // Project all institutions
  const projected = useMemo(
    () => institutions.map((inst) => ({ ...inst, ...project(inst.lat, inst.lng) })),
    []
  );

  // Active flows (first 5 for map display)
  const activeFlows = tokenFlows.slice(0, 6);

  return (
    <div className="p-4 lg:p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold font-heading">Settlement Network</h1>
          <p className="text-sm text-muted-foreground">Institutional Token Transfers · Live Settlement Feed</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-md panel">
          <span className="w-2 h-2 rounded-full bg-success animate-pulse-glow" />
          <span className="text-xs font-mono-data">NETWORK ONLINE · {networkStats.activeInstitutions} NODES</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: 'Total Settled', value: fmtMoney(networkStats.totalSettled), icon: DollarSign },
          { label: 'Daily Volume', value: fmtMoney(networkStats.dailyVolume), icon: Activity },
          { label: 'RWA Tokenized', value: fmtMoney(networkStats.totalRWATokenized), icon: Building2 },
          { label: 'Total Tokens', value: `${(networkStats.totalTokens / 1e6).toFixed(1)}M`, icon: Zap },
          { label: 'Avg Settlement', value: networkStats.avgSettlementTime, icon: Clock },
          { label: 'Uptime', value: `${networkStats.networkUptime}%`, icon: Server },
        ].map((s) => (
          <div key={s.label} className="panel p-3">
            <s.icon className="w-4 h-4 text-primary mb-1.5" />
            <div className="text-lg font-bold font-mono-data">{s.value}</div>
            <div className="text-[10px] text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Map + Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-4">
        {/* Map */}
        <div className="panel p-4 relative overflow-hidden">
          <h3 className="text-sm font-semibold mb-3">Global Settlement Map — Live Token Flows</h3>
          <div className="relative grid-bg rounded-lg overflow-hidden" style={{ aspectRatio: '2/1' }}>
            <svg viewBox="0 0 1000 500" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
              {/* Flow paths */}
              {activeFlows.map((flow, i) => {
                const from = instMap[flow.from];
                const to = instMap[flow.to];
                if (!from || !to) return null;
                const p1 = project(from.lat, from.lng);
                const p2 = project(to.lat, to.lng);
                return (
                  <g key={i}>
                    <path
                      d={curvedPath(p1.x, p1.y, p2.x, p2.y)}
                      fill="none"
                      stroke="hsl(var(--primary))"
                      strokeWidth="1.5"
                      strokeOpacity="0.25"
                    />
                    <path
                      d={curvedPath(p1.x, p1.y, p2.x, p2.y)}
                      fill="none"
                      stroke="hsl(var(--primary))"
                      strokeWidth="2"
                      strokeOpacity="0.8"
                      strokeDasharray="6 14"
                      className="animate-dash"
                    />
                  </g>
                );
              })}

              {/* Institution nodes */}
              {projected.map((inst) => (
                <g key={inst.id}>
                  {/* Pulse ring */}
                  <circle cx={inst.x} cy={inst.y} r="8" fill="none" stroke="hsl(var(--primary))" strokeWidth="1" opacity="0.4">
                    <animate attributeName="r" values="4;14;4" dur="2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.6;0;0.6" dur="2s" repeatCount="indefinite" />
                  </circle>
                  <circle cx={inst.x} cy={inst.y} r="4" fill="hsl(var(--primary))" />
                  <circle cx={inst.x} cy={inst.y} r="2" fill="hsl(var(--primary-foreground))" />
                  <text
                    x={inst.x}
                    y={inst.y - 10}
                    textAnchor="middle"
                    fill="hsl(var(--foreground))"
                    fontSize="9"
                    fontFamily="JetBrains Mono"
                    className="pointer-events-none"
                  >
                    {inst.name}
                  </text>
                  <text
                    x={inst.x}
                    y={inst.y + 16}
                    textAnchor="middle"
                    fill="hsl(var(--muted-foreground))"
                    fontSize="8"
                    fontFamily="JetBrains Mono"
                    className="pointer-events-none"
                  >
                    ${inst.balance}B
                  </text>
                </g>
              ))}
            </svg>
          </div>

          {/* Institution legend */}
          <div className="mt-3 grid grid-cols-2 md:grid-cols-5 gap-2">
            {institutions.slice(0, 5).map((inst) => (
              <div key={inst.id} className="text-[10px] font-mono-data flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span className="truncate">{inst.name}</span>
                <span className="text-muted-foreground ml-auto">${inst.balance}B</span>
              </div>
            ))}
          </div>
        </div>

        {/* Live feed */}
        <div className="panel flex flex-col overflow-hidden">
          <div className="px-3 py-2 border-b border-border flex items-center justify-between">
            <span className="text-sm font-semibold">Live Settlement Feed</span>
            <span className="w-2 h-2 rounded-full bg-success animate-pulse-glow" />
          </div>
          <div className="flex-1 overflow-y-auto scrollbar-thin max-h-[460px]">
            {feed.map((item, i) => (
              <div
                key={i}
                className={`px-3 py-2 border-b border-border/30 text-[11px] font-mono-data animate-slide-up ${
                  i === 0 ? 'bg-primary/5' : ''
                }`}
              >
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-primary font-semibold">[{item.type}]</span>
                  <span className={`text-[9px] px-1.5 rounded ${item.status === 'SUCCESS' ? 'bg-success/15 text-success' : 'bg-yellow-500/15 text-yellow-500'}`}>
                    {item.status}
                  </span>
                </div>
                <div className="text-foreground/80 truncate">${item.amount}M · {item.asset}</div>
                <div className="text-muted-foreground text-[10px]">{item.token} · {item.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Institutional investments table */}
      <div>
        <h3 className="text-sm font-semibold mb-3">Institutional Investments & Deposits</h3>
        <div className="panel overflow-hidden">
          <table className="w-full text-xs">
            <thead className="border-b border-border bg-muted/20">
              <tr className="text-muted-foreground">
                <th className="px-3 py-2 text-left font-medium">Institution</th>
                <th className="px-3 py-2 text-left font-medium">Type</th>
                <th className="px-3 py-2 text-left font-medium">Location</th>
                <th className="px-3 py-2 text-left font-medium">Role</th>
                <th className="px-3 py-2 text-right font-medium">AUM / Balance</th>
                <th className="px-3 py-2 text-right font-medium">RWA Allocation</th>
                <th className="px-3 py-2 text-right font-medium">Tokens Held</th>
              </tr>
            </thead>
            <tbody>
              {institutions.map((inst) => (
                <tr key={inst.id} className="border-b border-border/40 hover:bg-muted/20">
                  <td className="px-3 py-2.5 font-semibold">{inst.name}</td>
                  <td className="px-3 py-2.5 text-muted-foreground">{inst.type}</td>
                  <td className="px-3 py-2.5 text-muted-foreground">{inst.location}</td>
                  <td className="px-3 py-2.5">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono-data bg-primary/10 text-primary">{inst.role}</span>
                  </td>
                  <td className="px-3 py-2.5 text-right font-mono-data font-semibold">${inst.balance}B</td>
                  <td className="px-3 py-2.5 text-right font-mono-data text-success">{(inst.balance * 0.32).toFixed(2)}B</td>
                  <td className="px-3 py-2.5 text-right font-mono-data">{Math.floor(inst.balance * 48000).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}