import { motion } from "framer-motion";
import { Monitor, Clock } from "lucide-react";
import SectorPanel from "@/components/screener/SectorPanel";
import MarketProfilePanel from "@/components/screener/MarketProfilePanel";
import VolumeProfilePanel from "@/components/screener/VolumeProfilePanel";
import BigTradePanel from "@/components/screener/BigTradePanel";
import OptionsPanel from "@/components/screener/OptionsPanel";
import GainersLosersPanel from "@/components/screener/GainersLosersPanel";
import DeckPanel from "@/components/screener/DeckPanel";
import { useEffect, useState } from "react";

const Index = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background p-2 flex flex-col gap-2">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between px-4 py-2 bg-card border border-border rounded-md"
      >
        <div className="flex items-center gap-3">
          <Monitor size={18} className="text-primary" />
          <h1 className="font-sans text-sm font-bold text-foreground tracking-wide">
            INSTITUTIONAL INTRADAY SCREENER
          </h1>
          <span className="px-2 py-0.5 text-[10px] font-bold bg-primary/10 text-primary rounded">PRO</span>
        </div>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span>NIFTY <span className="text-gain font-semibold">22,456.80 (+0.42%)</span></span>
          <span>BANK <span className="text-gain font-semibold">46,892.10 (+1.24%)</span></span>
          <span>VIX <span className="text-loss font-semibold">13.42 (-2.1%)</span></span>
          <div className="flex items-center gap-1">
            <Clock size={12} />
            <span className="font-mono">{time.toLocaleTimeString("en-IN", { hour12: false })}</span>
          </div>
        </div>
      </motion.header>

      {/* Row 1: Sector + Market Profile */}
      <div className="grid grid-cols-2 gap-2 flex-1 min-h-0">
        <SectorPanel />
        <MarketProfilePanel />
      </div>

      {/* Row 2: Volume Profile + Big Trades */}
      <div className="grid grid-cols-2 gap-2 flex-1 min-h-0">
        <VolumeProfilePanel />
        <BigTradePanel />
      </div>

      {/* Row 3: Options + Gainers/Losers */}
      <div className="grid grid-cols-2 gap-2 flex-1 min-h-0">
        <OptionsPanel />
        <GainersLosersPanel />
      </div>

      {/* Row 4: Deck - Full width */}
      <div className="flex-1 min-h-0">
        <DeckPanel />
      </div>
    </div>
  );
};

export default Index;
