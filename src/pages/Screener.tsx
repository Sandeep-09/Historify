import { motion } from "framer-motion";
import { Monitor, Clock } from "lucide-react";
import SectorPanel from "@/components/screener/SectorPanel";
import MarketProfilePanel from "@/components/screener/MarketProfilePanel";
import VolumeProfilePanel from "@/components/screener/VolumeProfilePanel";
import BigTradePanel from "@/components/screener/BigTradePanel";
import OptionsPanel from "@/components/screener/OptionsPanel";
import GainersLosersPanel from "@/components/screener/GainersLosersPanel";
import DeckPanel from "@/components/screener/DeckPanel";
import AppNavbar from "@/components/AppNavbar";
import { useEffect, useState } from "react";

const Screener = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background p-3 flex flex-col gap-3">
      <AppNavbar />

      {/* Ticker bar */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <Monitor size={16} className="text-primary" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground tracking-tight">Intraday Screener</h1>
            <p className="text-xs text-muted-foreground">Institutional-grade market intelligence</p>
          </div>
        </div>
        <div className="flex items-center gap-5 text-xs">
          <span className="text-muted-foreground">NIFTY <span className="text-gain font-bold font-mono">22,456.80 <span className="text-[10px]">(+0.42%)</span></span></span>
          <span className="text-muted-foreground">BANK <span className="text-gain font-bold font-mono">46,892.10 <span className="text-[10px]">(+1.24%)</span></span></span>
          <span className="text-muted-foreground">VIX <span className="text-loss font-bold font-mono">13.42 <span className="text-[10px]">(-2.1%)</span></span></span>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Clock size={12} />
            <span className="font-mono">{time.toLocaleTimeString("en-IN", { hour12: false })}</span>
          </div>
        </div>
      </div>

      {/* Row 1 */}
      <div className="grid grid-cols-2 gap-3 flex-1 min-h-0">
        <SectorPanel />
        <MarketProfilePanel />
      </div>
      {/* Row 2 */}
      <div className="grid grid-cols-2 gap-3 flex-1 min-h-0">
        <VolumeProfilePanel />
        <BigTradePanel />
      </div>
      {/* Row 3 */}
      <div className="grid grid-cols-2 gap-3 flex-1 min-h-0">
        <OptionsPanel />
        <GainersLosersPanel />
      </div>
      {/* Row 4 */}
      <div className="flex-1 min-h-0">
        <DeckPanel />
      </div>
    </div>
  );
};

export default Screener;
