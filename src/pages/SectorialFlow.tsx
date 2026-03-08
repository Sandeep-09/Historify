import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Flame } from "lucide-react";
import AppNavbar from "@/components/AppNavbar";

interface SectorStock {
  symbol: string;
  price: string;
  change: number;
  volume: string;
  weight: number;
}

interface Sector {
  name: string;
  change: number;
  marketCap: string;
  stocks: SectorStock[];
}

const sectorsData: Record<string, Sector> = {
  "NIFTY 50": {
    name: "NIFTY 50", change: +0.42, marketCap: "₹198L Cr",
    stocks: [
      { symbol: "RELIANCE", price: "2,948", change: +1.12, volume: "12.4M", weight: 10.2 },
      { symbol: "TCS", price: "3,782", change: -0.67, volume: "5.6M", weight: 4.8 },
      { symbol: "HDFCBANK", price: "1,686", change: +0.85, volume: "18.2M", weight: 8.1 },
      { symbol: "INFY", price: "1,521", change: -0.45, volume: "8.9M", weight: 5.2 },
      { symbol: "ICICIBANK", price: "1,245", change: +1.34, volume: "14.8M", weight: 6.4 },
      { symbol: "BHARTIARTL", price: "1,580", change: +0.92, volume: "6.2M", weight: 4.1 },
      { symbol: "SBIN", price: "820", change: -0.32, volume: "22.1M", weight: 3.2 },
      { symbol: "ITC", price: "465", change: +0.28, volume: "15.8M", weight: 3.5 },
      { symbol: "KOTAKBANK", price: "1,890", change: -0.18, volume: "4.8M", weight: 2.9 },
      { symbol: "LT", price: "3,450", change: +1.56, volume: "3.2M", weight: 3.8 },
    ],
  },
  "NIFTY BANK": {
    name: "NIFTY BANK", change: +1.24, marketCap: "₹42L Cr",
    stocks: [
      { symbol: "HDFCBANK", price: "1,686", change: +0.85, volume: "18.2M", weight: 28.5 },
      { symbol: "ICICIBANK", price: "1,245", change: +1.34, volume: "14.8M", weight: 22.1 },
      { symbol: "KOTAKBANK", price: "1,890", change: -0.18, volume: "4.8M", weight: 12.4 },
      { symbol: "SBIN", price: "820", change: -0.32, volume: "22.1M", weight: 10.8 },
      { symbol: "AXISBANK", price: "1,120", change: +1.78, volume: "11.2M", weight: 9.2 },
      { symbol: "INDUSINDBK", price: "1,450", change: +2.12, volume: "5.4M", weight: 5.8 },
      { symbol: "BANDHANBNK", price: "225", change: -1.45, volume: "8.9M", weight: 2.1 },
      { symbol: "FEDERALBNK", price: "165", change: +0.62, volume: "12.8M", weight: 1.8 },
    ],
  },
  "NIFTY IT": {
    name: "NIFTY IT", change: -0.67, marketCap: "₹32L Cr",
    stocks: [
      { symbol: "TCS", price: "3,782", change: -0.67, volume: "5.6M", weight: 28.2 },
      { symbol: "INFY", price: "1,521", change: -0.45, volume: "8.9M", weight: 24.8 },
      { symbol: "WIPRO", price: "445", change: -3.12, volume: "7.8M", weight: 8.5 },
      { symbol: "HCLTECH", price: "1,680", change: -0.22, volume: "4.2M", weight: 12.4 },
      { symbol: "TECHM", price: "1,312", change: -2.78, volume: "5.4M", weight: 7.8 },
      { symbol: "LTIM", price: "5,420", change: +0.34, volume: "1.8M", weight: 6.2 },
      { symbol: "MPHASIS", price: "2,340", change: -1.12, volume: "0.8M", weight: 3.4 },
    ],
  },
  "NIFTY PHARMA": {
    name: "NIFTY PHARMA", change: +0.89, marketCap: "₹18L Cr",
    stocks: [
      { symbol: "SUNPHARMA", price: "1,620", change: +1.45, volume: "6.8M", weight: 25.2 },
      { symbol: "DRREDDY", price: "5,890", change: -2.34, volume: "1.2M", weight: 18.4 },
      { symbol: "CIPLA", price: "1,234", change: -1.98, volume: "3.6M", weight: 12.8 },
      { symbol: "DIVISLAB", price: "4,520", change: +2.12, volume: "1.4M", weight: 10.2 },
      { symbol: "APOLLOHOSP", price: "6,120", change: -1.76, volume: "0.9M", weight: 8.8 },
      { symbol: "BIOCON", price: "285", change: +0.72, volume: "5.2M", weight: 4.2 },
    ],
  },
  "NIFTY METAL": {
    name: "NIFTY METAL", change: +2.14, marketCap: "₹8L Cr",
    stocks: [
      { symbol: "TATASTEEL", price: "142", change: +3.95, volume: "32.4M", weight: 22.8 },
      { symbol: "JSWSTEEL", price: "878", change: +2.87, volume: "8.2M", weight: 20.1 },
      { symbol: "HINDALCO", price: "545", change: +3.21, volume: "14.8M", weight: 18.4 },
      { symbol: "COALINDIA", price: "432", change: +2.45, volume: "11.6M", weight: 12.2 },
      { symbol: "VEDL", price: "312", change: +1.88, volume: "18.2M", weight: 8.5 },
      { symbol: "NMDC", price: "225", change: +1.42, volume: "9.8M", weight: 5.8 },
    ],
  },
  "NIFTY AUTO": {
    name: "NIFTY AUTO", change: -0.32, marketCap: "₹22L Cr",
    stocks: [
      { symbol: "TATAMOTORS", price: "945", change: +1.24, volume: "15.3M", weight: 18.5 },
      { symbol: "MARUTI", price: "12,450", change: +0.42, volume: "1.8M", weight: 22.4 },
      { symbol: "M&M", price: "1,820", change: -0.78, volume: "5.4M", weight: 16.2 },
      { symbol: "BAJAJ-AUTO", price: "8,920", change: -1.22, volume: "0.9M", weight: 12.8 },
      { symbol: "HEROMOTOCO", price: "4,560", change: -0.45, volume: "1.2M", weight: 8.4 },
      { symbol: "EICHERMOT", price: "4,120", change: +0.62, volume: "1.1M", weight: 7.2 },
    ],
  },
  "NIFTY ENERGY": {
    name: "NIFTY ENERGY", change: +1.78, marketCap: "₹38L Cr",
    stocks: [
      { symbol: "RELIANCE", price: "2,948", change: +1.12, volume: "12.4M", weight: 32.5 },
      { symbol: "NTPC", price: "345", change: +2.34, volume: "18.8M", weight: 14.2 },
      { symbol: "POWERGRID", price: "285", change: +1.78, volume: "12.4M", weight: 10.8 },
      { symbol: "ONGC", price: "265", change: +1.56, volume: "15.2M", weight: 8.2 },
      { symbol: "ADANIGREEN", price: "1,420", change: +3.12, volume: "4.8M", weight: 6.5 },
      { symbol: "TATAPOWER", price: "398", change: +2.45, volume: "22.4M", weight: 5.8 },
    ],
  },
  "NIFTY FMCG": {
    name: "NIFTY FMCG", change: +0.15, marketCap: "₹55L Cr",
    stocks: [
      { symbol: "ITC", price: "465", change: +0.28, volume: "15.8M", weight: 24.8 },
      { symbol: "HINDUNILVR", price: "2,520", change: -0.12, volume: "3.2M", weight: 22.4 },
      { symbol: "NESTLEIND", price: "24,800", change: +0.35, volume: "0.2M", weight: 12.5 },
      { symbol: "BRITANNIA", price: "5,420", change: +0.18, volume: "0.8M", weight: 8.2 },
      { symbol: "DABUR", price: "565", change: -0.42, volume: "4.2M", weight: 6.4 },
      { symbol: "MARICO", price: "612", change: +0.22, volume: "3.8M", weight: 5.2 },
    ],
  },
  "NIFTY REALTY": {
    name: "NIFTY REALTY", change: -1.12, marketCap: "₹4L Cr",
    stocks: [
      { symbol: "DLF", price: "720", change: -1.45, volume: "8.2M", weight: 28.5 },
      { symbol: "GODREJPROP", price: "1,840", change: -0.88, volume: "2.4M", weight: 18.2 },
      { symbol: "OBEROIRLTY", price: "1,520", change: -1.62, volume: "1.8M", weight: 14.8 },
      { symbol: "PRESTIGE", price: "890", change: -0.72, volume: "3.2M", weight: 10.2 },
      { symbol: "BRIGADE", price: "1,120", change: +0.34, volume: "1.4M", weight: 6.8 },
    ],
  },
};

const getHeatColor = (change: number): string => {
  if (change >= 3) return "hsl(var(--success) / 0.9)";
  if (change >= 2) return "hsl(var(--success) / 0.7)";
  if (change >= 1) return "hsl(var(--success) / 0.5)";
  if (change >= 0) return "hsl(var(--success) / 0.25)";
  if (change >= -1) return "hsl(var(--destructive) / 0.25)";
  if (change >= -2) return "hsl(var(--destructive) / 0.5)";
  return "hsl(var(--destructive) / 0.7)";
};

const getTextColor = (change: number): string => {
  if (Math.abs(change) >= 2) return "text-foreground";
  return "text-foreground/80";
};

const SectorialFlow = () => {
  const navigate = useNavigate();
  const [selectedSector, setSelectedSector] = useState<string | null>(null);
  const sectorKeys = Object.keys(sectorsData);
  const selected = selectedSector ? sectorsData[selectedSector] : null;

  return (
    <div className="min-h-screen bg-background p-3 flex flex-col gap-3">
      <AppNavbar />

      {/* Page Header */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <Flame size={16} className="text-primary" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground tracking-tight">Sectorial Flow</h1>
            <p className="text-xs text-muted-foreground">Click a sector to drill into constituent stocks</p>
          </div>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <span className="text-success font-bold text-sm">{sectorKeys.filter(k => sectorsData[k].change > 0).length}</span>
              <span className="text-[10px] text-muted-foreground">Bullish</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-destructive font-bold text-sm">{sectorKeys.filter(k => sectorsData[k].change < 0).length}</span>
              <span className="text-[10px] text-muted-foreground">Bearish</span>
            </div>
          </div>
        </div>
      </div>

      {/* Heat Map Legend */}
      <div className="flex items-center gap-4 px-1 text-[10px] text-muted-foreground">
        <div className="flex items-center gap-1">
          <div className="w-4 h-3 rounded-sm" style={{ background: "hsl(var(--destructive) / 0.7)" }} />
          <span>-3%</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-4 h-3 rounded-sm" style={{ background: "hsl(var(--destructive) / 0.25)" }} />
          <span>-1%</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-4 h-3 rounded-sm" style={{ background: "hsl(var(--success) / 0.25)" }} />
          <span>+1%</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-4 h-3 rounded-sm" style={{ background: "hsl(var(--success) / 0.7)" }} />
          <span>+3%</span>
        </div>
      </div>

      {/* Sector Heat Map Grid */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-3 md:grid-cols-5 gap-3"
      >
        {sectorKeys.map((key, i) => {
          const sector = sectorsData[key];
          const isSelected = selectedSector === key;
          return (
            <motion.button
              key={key}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setSelectedSector(isSelected ? null : key)}
              className={`relative p-4 rounded-xl border transition-all duration-300 cursor-pointer text-left ${
                isSelected
                  ? "border-primary ring-1 ring-primary/30 shadow-[0_0_24px_hsl(var(--primary)/0.15)]"
                  : "border-border/20 hover:border-border/50"
              }`}
              style={{ background: getHeatColor(sector.change) }}
            >
              <div className={`text-xs font-bold ${getTextColor(sector.change)} mb-1`}>{sector.name}</div>
              <div className={`text-lg font-black font-mono ${sector.change >= 0 ? "text-foreground" : "text-foreground"}`}>
                {sector.change >= 0 ? "+" : ""}{sector.change}%
              </div>
              <div className="text-[10px] text-foreground/50 mt-1">{sector.marketCap}</div>
              {isSelected && (
                <motion.div
                  layoutId="selector"
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-primary rounded-full"
                />
              )}
            </motion.button>
          );
        })}
      </motion.div>

      {/* Constituent Stocks Table */}
      <AnimatePresence mode="wait">
        {selected && (
          <motion.div
            key={selectedSector}
            initial={{ opacity: 0, y: 20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: 10, height: 0 }}
            transition={{ duration: 0.3 }}
            className="flex-1 bg-card border border-border rounded-md panel-glow overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-secondary/50">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm" style={{ background: getHeatColor(selected.change) }} />
                <span className="font-sans text-xs font-bold text-foreground">{selected.name} — Constituents</span>
                <span className={`text-xs font-bold font-mono ${selected.change >= 0 ? "text-success" : "text-destructive"}`}>
                  {selected.change >= 0 ? "+" : ""}{selected.change}%
                </span>
              </div>
              <span className="text-[10px] text-muted-foreground">{selected.stocks.length} stocks</span>
            </div>

            {/* Inner heat map of stocks */}
            <div className="p-3 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-1.5 border-b border-border">
              {selected.stocks.map((stock) => (
                <div
                  key={stock.symbol}
                  className="p-2 rounded border border-border/20 text-center"
                  style={{ background: getHeatColor(stock.change) }}
                >
                  <div className="text-[10px] font-bold text-foreground">{stock.symbol}</div>
                  <div className={`text-xs font-black font-mono ${stock.change >= 0 ? "text-foreground" : "text-foreground"}`}>
                    {stock.change >= 0 ? "+" : ""}{stock.change}%
                  </div>
                </div>
              ))}
            </div>

            {/* Detailed table */}
            <div className="overflow-auto scrollbar-thin">
              <table className="w-full text-xs">
                <thead className="bg-secondary/40">
                  <tr className="text-muted-foreground text-[10px] uppercase tracking-wider">
                    <th className="text-left px-4 py-2 border-b border-border">#</th>
                    <th className="text-left px-4 py-2 border-b border-border">Stock</th>
                    <th className="text-right px-4 py-2 border-b border-border">Price</th>
                    <th className="text-right px-4 py-2 border-b border-border">Change %</th>
                    <th className="text-right px-4 py-2 border-b border-border">Volume</th>
                    <th className="text-right px-4 py-2 border-b border-border">Weight %</th>
                    <th className="text-center px-4 py-2 border-b border-border">Heat</th>
                  </tr>
                </thead>
                <tbody>
                  {selected.stocks.map((stock, i) => (
                    <tr key={stock.symbol} className="border-b border-border/30 hover:bg-secondary/20 transition-colors">
                      <td className="px-4 py-2 text-muted-foreground">{i + 1}</td>
                      <td className="px-4 py-2 font-semibold text-foreground">{stock.symbol}</td>
                      <td className="px-4 py-2 text-right font-mono text-foreground">{stock.price}</td>
                      <td className={`px-4 py-2 text-right font-bold ${stock.change >= 0 ? "text-success" : "text-destructive"}`}>
                        {stock.change >= 0 ? "+" : ""}{stock.change}%
                      </td>
                      <td className="px-4 py-2 text-right text-muted-foreground">{stock.volume}</td>
                      <td className="px-4 py-2 text-right text-foreground">{stock.weight}%</td>
                      <td className="px-4 py-2">
                        <div className="flex justify-center">
                          <div className="w-8 h-3 rounded-sm" style={{ background: getHeatColor(stock.change) }} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!selected && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex-1 flex items-center justify-center text-muted-foreground text-sm"
        >
          Select a sector above to view its constituent stocks
        </motion.div>
      )}
    </div>
  );
};

export default SectorialFlow;
