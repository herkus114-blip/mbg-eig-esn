import { useState } from 'react';
import { roadmapMilestones, revenueStreams, financialOutlook, integrationFeatures } from '@/lib/mockData';
import {
  ChevronLeft, ChevronRight, Repeat, Boxes, ShieldCheck, ListChecks,
  ArrowLeftRight, Landmark, Activity, Coins, Building2, TrendingUp, Zap
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';

const iconMap = {
  Repeat, Boxes, ShieldCheck, ListChecks, ArrowLeftRight, Landmark, Activity, Coins, Building2
};

const slides = ['roadmap', 'revenue', 'financials', 'integration'];

export default function InvestorDemo() {
  const [slide, setSlide] = useState(0);

  const next = () => setSlide((s) => Math.min(s + 1, slides.length - 1));
  const prev = () => setSlide((s) => Math.max(s - 1, 0));

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="px-4 lg:px-6 pt-4 pb-3 flex items-center justify-between flex-wrap gap-2">
        <div>
          <h1 className="text-2xl font-bold font-heading">Partner Demo — Strategic Roadmap</h1>
          <p className="text-sm text-muted-foreground">EIG × MultiBank Group Joint Venture · Conventional Trading ↔ RWA Tokenization</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={prev}
            disabled={slide === 0}
            className="p-2 rounded-md panel disabled:opacity-30 hover:panel-glow transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-xs font-mono-data text-muted-foreground px-2">
            {slide + 1} / {slides.length}
          </span>
          <button
            onClick={next}
            disabled={slide === slides.length - 1}
            className="p-2 rounded-md panel disabled:opacity-30 hover:panel-glow transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Slide content */}
      <div className="flex-1 overflow-y-auto scrollbar-thin px-4 lg:px-6 pb-4">
        {slide === 0 && <RoadmapSlide />}
        {slide === 1 && <RevenueSlide />}
        {slide === 2 && <FinancialsSlide />}
        {slide === 3 && <IntegrationSlide />}
      </div>

      {/* Slide indicators */}
      <div className="px-4 lg:px-6 py-3 border-t border-border flex items-center justify-center gap-2">
        {slides.map((s, i) => (
          <button
            key={s}
            onClick={() => setSlide(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === slide ? 'w-8 bg-primary' : 'w-1.5 bg-muted-foreground/30'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Slide 1: Roadmap ──────────────────────────────────────────
function RoadmapSlide() {
  return (
    <div className="animate-slide-up space-y-4">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold font-heading mb-2">Joint Venture Roadmap</h2>
        <p className="text-sm text-muted-foreground">Integrating MetaTrader 5 with ESN RWA Tokenization Network</p>
      </div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-1/2" />

        <div className="space-y-6">
          {roadmapMilestones.map((m, i) => (
            <div
              key={i}
              className={`relative flex gap-4 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
            >
              {/* Node */}
              <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-primary ring-4 ring-primary/20 -translate-x-1/2 mt-2 z-10" />

              {/* Content */}
              <div className={`ml-10 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}>
                <div className="panel p-4 hover:panel-glow transition-all">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono-data bg-primary/15 text-primary">{m.phase}</span>
                    <span className="text-[10px] text-muted-foreground font-mono-data">{m.period}</span>
                  </div>
                  <h3 className="font-bold font-heading mb-2">{m.title}</h3>
                  <ul className={`space-y-1 text-xs text-muted-foreground ${i % 2 === 0 ? 'md:text-right' : ''}`}>
                    {m.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-1.5">
                        {i % 2 !== 0 && <span className="text-primary mt-0.5">▸</span>}
                        <span className="flex-1">{item}</span>
                        {i % 2 === 0 && <span className="text-primary mt-0.5 order-first">▸</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Slide 2: Revenue Streams ──────────────────────────────────
function RevenueSlide() {
  return (
    <div className="animate-slide-up">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold font-heading mb-2">Revenue Streams</h2>
        <p className="text-sm text-muted-foreground">Nine diversified income channels across the JV ecosystem</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {revenueStreams.map((r) => {
          const Icon = iconMap[r.icon] || TrendingUp;
          return (
            <div key={r.name} className="panel p-4 hover:panel-glow transition-all group">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-4 h-4 text-primary" />
                </div>
                <h3 className="font-semibold text-sm">{r.name}</h3>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div>
                  <div className="text-[10px] text-muted-foreground">Year 1</div>
                  <div className="text-sm font-bold font-mono-data">${r.y1}M</div>
                </div>
                <div>
                  <div className="text-[10px] text-muted-foreground">Year 3</div>
                  <div className="text-sm font-bold font-mono-data text-chart-4">${r.y3}M</div>
                </div>
                <div>
                  <div className="text-[10px] text-muted-foreground">Year 10</div>
                  <div className="text-sm font-bold font-mono-data text-success">${r.y10}M</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Total bar */}
      <div className="mt-4 panel p-4">
        <h3 className="text-sm font-semibold mb-3">Cumulative Revenue Projection by Stream</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={revenueStreams.map(r => ({ name: r.name, y10: r.y10 }))} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--grid-line))" horizontal={false} />
            <XAxis type="number" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis type="category" dataKey="name" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }} axisLine={false} tickLine={false} width={120} />
            <Tooltip
              contentStyle={{ background: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))', borderRadius: '0.5rem', fontSize: '11px' }}
              formatter={(v) => [`$${v}M`, 'Year 10 Revenue']}
            />
            <Bar dataKey="y10" radius={[0, 4, 4, 0]}>
              {revenueStreams.map((_, i) => (
                <Cell key={i} fill={`hsl(var(--chart-${(i % 5) + 1}))`} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// ─── Slide 3: Financial Outlook ────────────────────────────────
function FinancialsSlide() {
  return (
    <div className="animate-slide-up">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold font-heading mb-2">Illustrative Financial Outlook</h2>
        <p className="text-sm text-muted-foreground">Strategic ROI trajectory — Year 1 through Year 10</p>
      </div>

      {/* Big numbers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {financialOutlook.map((f) => (
          <div key={f.period} className="panel p-6 text-center hover:panel-glow transition-all">
            <div className="text-sm text-muted-foreground font-mono-data mb-2">{f.period}</div>
            <div className="space-y-3">
              <div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Revenue</div>
                <div className="text-3xl font-bold font-mono-data text-primary">USD {f.revenue}</div>
              </div>
              <div className="h-px bg-border" />
              <div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Net Profit</div>
                <div className="text-3xl font-bold font-mono-data text-success">USD {f.profit}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="panel p-4">
        <h3 className="text-sm font-semibold mb-3">Revenue & Profit Growth Trajectory</h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={financialOutlook}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--grid-line))" vertical={false} />
            <XAxis dataKey="period" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ background: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))', borderRadius: '0.5rem', fontSize: '11px' }}
              formatter={(v) => [`$${v}M`, '']}
            />
            <Bar dataKey="revenueMid" name="Revenue" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            <Bar dataKey="profitMid" name="Net Profit" fill="hsl(var(--success))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <div className="flex items-center justify-center gap-4 mt-2 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-primary" />
            <span className="text-muted-foreground">Revenue (Mid-point)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-success" />
            <span className="text-muted-foreground">Net Profit (Mid-point)</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Slide 4: Integration ──────────────────────────────────────
function IntegrationSlide() {
  return (
    <div className="animate-slide-up">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold font-heading mb-2">Platform Integration</h2>
        <p className="text-sm text-muted-foreground">Bridging MultiBank Group MT5 with EIG ESN Network</p>
      </div>

      {/* Integration diagram */}
      <div className="panel p-6 mb-4">
        <div className="flex items-center justify-center gap-4 md:gap-8 flex-wrap">
          <div className="text-center">
            <div className="w-20 h-20 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-2">
              <TrendingUp className="w-9 h-9 text-primary" />
            </div>
            <div className="text-sm font-bold">MultiBank Group</div>
            <div className="text-[10px] text-muted-foreground font-mono-data">MetaTrader 5</div>
          </div>

          <div className="flex flex-col items-center gap-1">
            <Zap className="w-5 h-5 text-primary animate-pulse-glow" />
            <div className="flex items-center gap-1">
              <div className="h-0.5 w-12 md:w-20 bg-primary/30" />
              <ChevronRight className="w-4 h-4 text-primary" />
              <ChevronLeft className="w-4 h-4 text-primary" />
              <div className="h-0.5 w-12 md:w-20 bg-primary/30" />
            </div>
            <div className="text-[10px] text-muted-foreground font-mono-data">ESN BRIDGE</div>
          </div>

          <div className="text-center">
            <div className="w-20 h-20 rounded-xl bg-success/10 flex items-center justify-center mx-auto mb-2">
              <Boxes className="w-9 h-9 text-success" />
            </div>
            <div className="text-sm font-bold">EIG ESN Network</div>
            <div className="text-[10px] text-muted-foreground font-mono-data">RWA Tokenization</div>
          </div>
        </div>
      </div>

      {/* Features grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {integrationFeatures.map((f, i) => (
          <div key={i} className="panel p-4 hover:panel-glow transition-all">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <span className="text-xs font-bold text-primary font-mono-data">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="font-semibold text-sm">{f.title}</h3>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">{f.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}