import { useState, useEffect } from 'react';
import { rwaAssets, aiInsightData } from '@/lib/mockData';
import {
  Brain, TrendingUp, Activity, Shield, Zap, Gauge,
  BarChart3, Sparkles, AlertTriangle, CheckCircle2
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  BarChart, Bar, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';

const riskColors = ['#22c55e', '#84cc16', '#eab308', '#f97316', '#ef4444'];

function riskColor(score) {
  if (score < 2) return 'text-success';
  if (score < 2.5) return 'text-chart-4';
  if (score < 3) return 'text-yellow-500';
  return 'text-destructive';
}

const radarData = [
  { metric: 'Liquidity', value: 89 },
  { metric: 'Stability', value: 82 },
  { metric: 'Growth', value: 91 },
  { metric: 'Security', value: 95 },
  { metric: 'Yield', value: 78 },
  { metric: 'Diversity', value: 72 },
];

export default function AIIntelligence() {
  const [scanning, setScanning] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState(rwaAssets[0]);
  const qm = aiInsightData.quantumMetrics;

  useEffect(() => {
    setScanning(true);
    const t = setTimeout(() => setScanning(false), 800);
    return () => clearTimeout(t);
  }, [selectedAsset]);

  return (
    <div className="p-4 lg:p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold font-heading flex items-center gap-2">
            <Brain className="w-6 h-6 text-primary" />
            AI Quantum Intelligence
          </h1>
          <p className="text-sm text-muted-foreground">Risk Analysis · Alpha Generation · Market Forecasting</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-md panel">
          <Sparkles className="w-4 h-4 text-primary animate-pulse-glow" />
          <span className="text-xs font-mono-data">Quantum Engine v4.2 · ONLINE</span>
        </div>
      </div>

      {/* Quantum metrics dashboard */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
        {[
          { label: 'Portfolio Risk Index', value: qm.portfolioRiskIndex, icon: Shield, color: 'text-success' },
          { label: 'Alpha Generation', value: `${qm.alphaGeneration}%`, icon: Zap, color: 'text-primary' },
          { label: 'Sharpe Ratio', value: qm.sharpeRatio, icon: Gauge, color: 'text-chart-4' },
          { label: 'Max Drawdown', value: `${qm.maxDrawdown}%`, icon: AlertTriangle, color: 'text-destructive' },
          { label: 'VaR (95%)', value: `${qm.var95}%`, icon: Activity, color: 'text-chart-5' },
          { label: 'Liquidity Score', value: `${qm.liquidityScore}/10`, icon: TrendingUp, color: 'text-success' },
          { label: 'Regime Prob.', value: `${qm.regimeProbability}%`, icon: Brain, color: 'text-primary' },
        ].map((m) => (
          <div key={m.label} className="panel p-3">
            <div className="flex items-center justify-between mb-1">
              <m.icon className={`w-4 h-4 ${m.color}`} />
            </div>
            <div className={`text-xl font-bold font-mono-data ${m.color}`}>{m.value}</div>
            <div className="text-[10px] text-muted-foreground leading-tight mt-0.5">{m.label}</div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Market growth forecast */}
        <div className="panel p-4 lg:col-span-2">
          <div className="flex items-center gap-2 mb-3">
            <BarChart3 className="w-4 h-4 text-primary" />
            <h3 className="text-sm font-semibold">Market Growth Forecast</h3>
            <span className="ml-auto text-[10px] text-muted-foreground font-mono-data">AI Projected · 6Q Forward</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={aiInsightData.marketGrowthForecast}>
              <defs>
                <linearGradient id="growthGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--grid-line))" />
              <XAxis dataKey="period" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))', borderRadius: '0.5rem', fontSize: '11px' }}
              />
              <Area type="monotone" dataKey="growth" stroke="hsl(var(--primary))" strokeWidth={2} fill="url(#growthGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Risk radar */}
        <div className="panel p-4">
          <div className="flex items-center gap-2 mb-3">
            <Gauge className="w-4 h-4 text-primary" />
            <h3 className="text-sm font-semibold">Portfolio Risk Matrix</h3>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="hsl(var(--grid-line))" />
              <PolarAngleAxis dataKey="metric" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 9 }} />
              <PolarRadiusAxis domain={[0, 100]} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 8 }} axisLine={false} />
              <Radar dataKey="value" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.3} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Opinion per asset */}
      <div>
        <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
          <Brain className="w-4 h-4 text-primary" />
          AI Quantum Advice — Per Asset Analysis
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-4">
          {/* Asset selector */}
          <div className="panel p-2 space-y-1 max-h-[400px] overflow-y-auto scrollbar-thin">
            {rwaAssets.map((a) => (
              <button
                key={a.id}
                onClick={() => setSelectedAsset(a)}
                className={`w-full text-left px-3 py-2 rounded transition-colors ${
                  selectedAsset.id === a.id ? 'bg-primary/10 glow-border' : 'hover:bg-muted/40'
                }`}
              >
                <div className="text-xs font-semibold truncate">{a.name}</div>
                <div className="flex items-center justify-between mt-0.5">
                  <span className="text-[10px] text-muted-foreground font-mono-data">{a.id}</span>
                  <span className={`text-[10px] font-mono-data font-bold ${riskColor(a.riskScore)}`}>
                    Risk: {a.riskScore}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Opinion panel */}
          <div className="panel p-4 relative overflow-hidden">
            {scanning && (
              <div className="absolute inset-0 bg-primary/5 flex items-center justify-center z-10">
                <div className="flex items-center gap-2 text-primary text-sm font-mono-data">
                  <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                  Quantum scanning...
                </div>
              </div>
            )}
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="text-lg font-bold font-heading">{selectedAsset.name}</h4>
                <p className="text-xs text-muted-foreground">{selectedAsset.location} · {selectedAsset.type}</p>
              </div>
              <div className="text-right">
                <div className={`text-2xl font-bold font-mono-data ${riskColor(selectedAsset.riskScore)}`}>
                  {selectedAsset.riskScore}
                </div>
                <div className="text-[10px] text-muted-foreground">Risk Index</div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 mb-3">
              <div className="rounded bg-muted/30 p-2 text-center">
                <div className="text-[10px] text-muted-foreground">AI Rating</div>
                <div className="text-xs font-bold text-primary">{selectedAsset.aiRating}</div>
              </div>
              <div className="rounded bg-muted/30 p-2 text-center">
                <div className="text-[10px] text-muted-foreground">Forecast</div>
                <div className="text-xs font-bold text-success">{selectedAsset.forecast}</div>
              </div>
              <div className="rounded bg-muted/30 p-2 text-center">
                <div className="text-[10px] text-muted-foreground">Yield</div>
                <div className="text-xs font-bold">{selectedAsset.annualYield}%</div>
              </div>
            </div>

            <div className="rounded-lg bg-primary/5 border border-primary/20 p-3 mb-3">
              <div className="flex items-center gap-1.5 mb-1.5">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                <span className="text-xs font-semibold text-primary">Quantum AI Opinion</span>
              </div>
              <p className="text-xs text-foreground/80 leading-relaxed">{selectedAsset.aiOpinion}</p>
            </div>

            {/* Risk score bars */}
            <div className="space-y-2">
              {[
                { label: 'Market Risk', value: selectedAsset.riskScore * 25 },
                { label: 'Liquidity Risk', value: (5 - selectedAsset.riskScore) * 18 },
                { label: 'Geopolitical Risk', value: selectedAsset.riskScore * 20 },
                { label: 'Execution Risk', value: (selectedAsset.riskScore - 1) * 22 },
              ].map((r) => (
                <div key={r.label}>
                  <div className="flex justify-between text-[10px] font-mono-data mb-0.5">
                    <span className="text-muted-foreground">{r.label}</span>
                    <span className="font-semibold">{r.value.toFixed(0)}%</span>
                  </div>
                  <div className="h-1 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${r.value}%`,
                        background: riskColors[Math.min(Math.floor(r.value / 25), 4)],
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}