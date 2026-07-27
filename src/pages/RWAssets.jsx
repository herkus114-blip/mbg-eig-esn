import { useState } from 'react';
import { rwaAssets } from '@/lib/mockData';
import { Image } from '@/components/ui/image';
import { MapPin, TrendingUp, Shield, Brain, Coins, ArrowRight } from 'lucide-react';

const assetImages = {
  'RWA-001': 'https://media.base44.com/images/public/6a66754cd30f70a6a45aa799/fc657ed9a_generated_a1196563.png',
  'RWA-002': 'https://media.base44.com/images/public/6a66754cd30f70a6a45aa799/c995c7148_generated_87ae74e4.png',
  'RWA-003': 'https://media.base44.com/images/public/6a66754cd30f70a6a45aa799/d0a8b6b97_generated_beaf88c3.png',
  'RWA-004': 'https://media.base44.com/images/public/6a66754cd30f70a6a45aa799/fc657ed9a_generated_a1196563.png',
  'RWA-005': 'https://media.base44.com/images/public/6a66754cd30f70a6a45aa799/3d8a2bff6_generated_bf283716.png',
  'RWA-006': 'https://media.base44.com/images/public/6a66754cd30f70a6a45aa799/af23a4025_generated_image.png',
};

function fmtMoney(v) {
  if (v >= 1e9) return `$${(v / 1e9).toFixed(2)}B`;
  if (v >= 1e6) return `$${(v / 1e6).toFixed(0)}M`;
  return `$${v.toLocaleString()}`;
}

export default function RWAAssets() {
  const [filter, setFilter] = useState('all');

  const totalValue = rwaAssets.reduce((s, a) => s + a.totalValue, 0);
  const totalTokens = rwaAssets.reduce((s, a) => s + a.tokensSold, 0);
  const avgYield = (rwaAssets.reduce((s, a) => s + a.annualYield, 0) / rwaAssets.length).toFixed(1);

  return (
    <div className="p-4 lg:p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold font-heading">RWA Asset Marketplace</h1>
          <p className="text-sm text-muted-foreground">Tokenized Real-World Infrastructure · ESN Network</p>
        </div>
        <div className="flex gap-2 text-xs font-mono-data">
          <div className="panel px-3 py-2">
            <span className="text-muted-foreground">Total Value </span>
            <span className="font-bold text-primary">{fmtMoney(totalValue)}</span>
          </div>
          <div className="panel px-3 py-2">
            <span className="text-muted-foreground">Tokens Sold </span>
            <span className="font-bold">{totalTokens.toLocaleString()}</span>
          </div>
          <div className="panel px-3 py-2">
            <span className="text-muted-foreground">Avg Yield </span>
            <span className="font-bold text-success">{avgYield}%</span>
          </div>
        </div>
      </div>

      {/* Asset cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {rwaAssets.map((asset) => (
          <div key={asset.id} className="panel overflow-hidden group hover:panel-glow transition-all">
            {/* Image */}
            <div className="relative h-44 overflow-hidden">
              <Image
                src={assetImages[asset.id]}
                alt={asset.name}
                className="w-full h-full"
                fittingType="fill"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
              <div className="absolute top-3 left-3 flex gap-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono-data bg-primary/20 text-primary backdrop-blur-sm">
                  {asset.id}
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono-data bg-success/20 text-success backdrop-blur-sm">
                  ● {asset.status}
                </span>
              </div>
              <div className="absolute bottom-3 left-3 right-3">
                <h3 className="text-lg font-bold font-heading text-white drop-shadow-lg">{asset.name}</h3>
                <div className="flex items-center gap-1 text-xs text-white/80">
                  <MapPin className="w-3 h-3" />
                  {asset.location}
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{asset.type}</span>
                <span className="text-[10px] font-mono-data px-2 py-0.5 rounded bg-muted">{asset.aiRating}</span>
              </div>

              {/* Key metrics */}
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded bg-muted/30 py-2">
                  <div className="text-[10px] text-muted-foreground">Total Value</div>
                  <div className="text-sm font-bold font-mono-data">{fmtMoney(asset.totalValue)}</div>
                </div>
                <div className="rounded bg-muted/30 py-2">
                  <div className="text-[10px] text-muted-foreground">Token Price</div>
                  <div className="text-sm font-bold font-mono-data">${asset.tokenPrice}</div>
                </div>
                <div className="rounded bg-muted/30 py-2">
                  <div className="text-[10px] text-muted-foreground">Yield</div>
                  <div className="text-sm font-bold font-mono-data text-success">{asset.annualYield}%</div>
                </div>
              </div>

              {/* Tokenization progress */}
              <div>
                <div className="flex justify-between text-[11px] font-mono-data mb-1">
                  <span className="text-muted-foreground">Tokenization Progress</span>
                  <span className="font-semibold">{asset.tokenizationProgress}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${asset.tokenizationProgress}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] font-mono-data text-muted-foreground mt-1">
                  <span>{asset.tokensSold.toLocaleString()} sold</span>
                  <span>{asset.tokensIssued.toLocaleString()} issued</span>
                </div>
              </div>

              {/* AI + Risk */}
              <div className="flex items-center gap-3 text-xs">
                <div className="flex items-center gap-1">
                  <Brain className="w-3.5 h-3.5 text-primary" />
                  <span className="text-muted-foreground">Risk:</span>
                  <span className="font-mono-data font-semibold">{asset.riskScore}</span>
                </div>
                <div className="flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5 text-success" />
                  <span className="text-muted-foreground">Forecast:</span>
                  <span className="font-mono-data font-semibold text-success">{asset.forecast}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-1">
                <button className="flex-1 py-2 rounded-md bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 transition-opacity">
                  Buy Tokens
                </button>
                <button className="px-3 py-2 rounded-md panel text-xs font-semibold hover:panel-glow transition-all">
                  Fractional · ${asset.fractionalMin}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}