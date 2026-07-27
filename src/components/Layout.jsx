import { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useTheme } from '@/lib/theme';
import {
  TrendingUp, Network, Presentation, Sun, Moon,
  ChevronDown, ChevronRight, Monitor, DollarSign,
  BarChart3, Coins, Building2, BrainCircuit,
  Landmark, ArrowLeftRight, Layers, Zap
} from 'lucide-react';

const mbgItems = [
  { label: 'MetaTrader 5', path: '/mt5', icon: Monitor },
  { label: 'Forex', path: '/forex', icon: DollarSign },
  { label: 'Stocks', path: '/stocks', icon: BarChart3 },
  { label: 'Commodities', path: '/commodities', icon: Coins },
];

const esnItems = [
  { label: 'RWA Assets', path: '/rwa-assets', icon: Building2 },
  { label: 'AI Intelligence', path: '/ai-intelligence', icon: BrainCircuit },
  { label: 'Treasury', path: '/treasury', icon: Landmark },
  { label: 'Settlement Network', path: '/settlement-network', icon: ArrowLeftRight },
];

function SidebarSection({ title, icon: Icon, items, defaultOpen, location }) {
  const [open, setOpen] = useState(defaultOpen);
  const isActive = items.some((item) => location.pathname === item.path);

  return (
    <div className="mb-1">
      <button
        onClick={() => setOpen(!open)}
        className={`w-full flex items-center gap-2 px-3 py-2.5 text-sm font-semibold rounded-md transition-colors ${
          isActive
            ? 'text-primary bg-primary/10'
            : 'text-foreground/70 hover:text-foreground hover:bg-muted/50'
        }`}
      >
        <Icon className="w-4 h-4 shrink-0" />
        <span className="flex-1 text-left">{title}</span>
        {open ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
      </button>
      {open && (
        <div className="mt-0.5 ml-3 pl-3 border-l border-border space-y-0.5">
          {items.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-2 px-3 py-2 text-sm rounded-md transition-colors ${
                  isActive
                    ? 'text-primary bg-primary/10 font-medium'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/40'
                }`
              }
            >
              <item.icon className="w-3.5 h-3.5 shrink-0" />
              {item.label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Layout() {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-md panel"
      >
        {mobileOpen ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
      </button>

      {/* Sidebar */}
      <aside className={`
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 fixed lg:static z-40
        w-[260px] h-full flex flex-col
        bg-sidebar border-r border-sidebar-border
        transition-transform duration-300
      `}>
        {/* Logo / Title */}
        <div className="px-4 py-4 border-b border-sidebar-border">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-primary/15 flex items-center justify-center shrink-0">
              <Layers className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-sm font-bold font-heading leading-tight">MBG &amp; EIG JV</h1>
              <p className="text-[10px] text-muted-foreground font-mono-data tracking-wider">QUANTUM TERMINAL</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto scrollbar-thin px-2 py-3">
          <SidebarSection title="MBG Trading" icon={TrendingUp} items={mbgItems} defaultOpen={true} location={location} />
          <SidebarSection title="ESN Network" icon={Network} items={esnItems} defaultOpen={true} location={location} />

          {/* Investor Demo */}
          <div className="mt-2 pt-2 border-t border-sidebar-border">
            <NavLink
              to="/investor-demo"
              className={({ isActive }) =>
                `flex items-center gap-2 px-3 py-2.5 text-sm font-semibold rounded-md transition-colors ${
                  isActive
                    ? 'text-primary bg-primary/10'
                    : 'text-foreground/70 hover:text-foreground hover:bg-muted/50'
                }`
              }
            >
              <Presentation className="w-4 h-4 shrink-0" />
              Partner Demo
            </NavLink>
          </div>
        </nav>

        {/* Theme toggle */}
        <div className="px-3 py-3 border-t border-sidebar-border">
          <button
            onClick={toggleTheme}
            className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md panel hover:panel-glow transition-all"
          >
            {theme === 'dark' ? (
              <>
                <Moon className="w-4 h-4 text-primary" />
                <span className="text-foreground/80">Obsidian Cobalt</span>
                <span className="ml-auto text-[10px] text-muted-foreground font-mono-data">DARK</span>
              </>
            ) : (
              <>
                <Sun className="w-4 h-4 text-primary" />
                <span className="text-foreground/80">Gallery Alabaster</span>
                <span className="ml-auto text-[10px] text-muted-foreground font-mono-data">LIGHT</span>
              </>
            )}
          </button>
          <div className="mt-2 px-3 flex items-center gap-1.5">
            <Zap className="w-3 h-3 text-success animate-pulse-glow" />
            <span className="text-[10px] text-muted-foreground font-mono-data">SYSTEM ONLINE · DEMO</span>
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-30 bg-black/50"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Main content */}
      <main className="flex-1 overflow-y-auto scrollbar-thin">
        <Outlet />
      </main>
    </div>
  );
}