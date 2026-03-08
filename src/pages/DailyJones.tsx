import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import AppNavbar from "@/components/AppNavbar";

type Signal = "BUY" | "SELL" | "NEUTRAL";

interface JonesData {
  daily: { crossing: Signal; value: string };
  weekly: { crossing: Signal; value: string };
  monthly: { crossing: Signal; value: string };
}

interface StockJones {
  symbol: string;
  price: string;
  jones: JonesData;
}

const stocksData: StockJones[] = [
  { symbol: "RELIANCE", price: "2,948.50", jones: { daily: { crossing: "BUY", value: "2,932" }, weekly: { crossing: "BUY", value: "2,890" }, monthly: { crossing: "BUY", value: "2,810" } } },
  { symbol: "TCS", price: "3,782.00", jones: { daily: { crossing: "SELL", value: "3,795" }, weekly: { crossing: "SELL", value: "3,820" }, monthly: { crossing: "NEUTRAL", value: "3,780" } } },
  { symbol: "HDFCBANK", price: "1,686.20", jones: { daily: { crossing: "BUY", value: "1,678" }, weekly: { crossing: "NEUTRAL", value: "1,685" }, monthly: { crossing: "BUY", value: "1,640" } } },
  { symbol: "INFY", price: "1,521.00", jones: { daily: { crossing: "SELL", value: "1,528" }, weekly: { crossing: "SELL", value: "1,545" }, monthly: { crossing: "SELL", value: "1,560" } } },
  { symbol: "ICICIBANK", price: "1,245.80", jones: { daily: { crossing: "BUY", value: "1,238" }, weekly: { crossing: "BUY", value: "1,220" }, monthly: { crossing: "NEUTRAL", value: "1,244" } } },
  { symbol: "SBIN", price: "820.50", jones: { daily: { crossing: "SELL", value: "825" }, weekly: { crossing: "NEUTRAL", value: "821" }, monthly: { crossing: "BUY", value: "798" } } },
  { symbol: "TATAMOTORS", price: "945.00", jones: { daily: { crossing: "BUY", value: "938" }, weekly: { crossing: "BUY", value: "920" }, monthly: { crossing: "BUY", value: "895" } } },
  { symbol: "ADANIENT", price: "2,780.00", jones: { daily: { crossing: "BUY", value: "2,760" }, weekly: { crossing: "BUY", value: "2,720" }, monthly: { crossing: "BUY", value: "2,650" } } },
  { symbol: "BAJFINANCE", price: "7,120.00", jones: { daily: { crossing: "SELL", value: "7,145" }, weekly: { crossing: "SELL", value: "7,200" }, monthly: { crossing: "SELL", value: "7,280" } } },
  { symbol: "WIPRO", price: "445.80", jones: { daily: { crossing: "SELL", value: "450" }, weekly: { crossing: "SELL", value: "462" }, monthly: { crossing: "NEUTRAL", value: "446" } } },
  { symbol: "KOTAKBANK", price: "1,890.00", jones: { daily: { crossing: "BUY", value: "1,882" }, weekly: { crossing: "NEUTRAL", value: "1,889" }, monthly: { crossing: "BUY", value: "1,845" } } },
  { symbol: "HINDALCO", price: "545.20", jones: { daily: { crossing: "BUY", value: "538" }, weekly: { crossing: "BUY", value: "525" }, monthly: { crossing: "BUY", value: "510" } } },
  { symbol: "TATASTEEL", price: "142.50", jones: { daily: { crossing: "BUY", value: "140" }, weekly: { crossing: "BUY", value: "136" }, monthly: { crossing: "NEUTRAL", value: "142" } } },
  { symbol: "TECHM", price: "1,312.00", jones: { daily: { crossing: "SELL", value: "1,320" }, weekly: { crossing: "NEUTRAL", value: "1,314" }, monthly: { crossing: "SELL", value: "1,350" } } },
  { symbol: "JSWSTEEL", price: "878.40", jones: { daily: { crossing: "BUY", value: "870" }, weekly: { crossing: "BUY", value: "855" }, monthly: { crossing: "BUY", value: "830" } } },
  { symbol: "DRREDDY", price: "5,890.00", jones: { daily: { crossing: "SELL", value: "5,910" }, weekly: { crossing: "SELL", value: "5,950" }, monthly: { crossing: "SELL", value: "6,020" } } },
  { symbol: "COALINDIA", price: "432.10", jones: { daily: { crossing: "BUY", value: "428" }, weekly: { crossing: "NEUTRAL", value: "431" }, monthly: { crossing: "BUY", value: "415" } } },
  { symbol: "MARUTI", price: "12,450.00", jones: { daily: { crossing: "NEUTRAL", value: "12,448" }, weekly: { crossing: "BUY", value: "12,280" }, monthly: { crossing: "BUY", value: "12,100" } } },
  { symbol: "APOLLOHOSP", price: "6,120.00", jones: { daily: { crossing: "SELL", value: "6,140" }, weekly: { crossing: "SELL", value: "6,200" }, monthly: { crossing: "NEUTRAL", value: "6,118" } } },
  { symbol: "CIPLA", price: "1,234.00", jones: { daily: { crossing: "NEUTRAL", value: "1,233" }, weekly: { crossing: "SELL", value: "1,250" }, monthly: { crossing: "SELL", value: "1,280" } } },
];

const SignalBadge = ({ signal }: { signal: Signal }) => {
  if (signal === "BUY") {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-bold bg-success/10 text-success border border-success/15">
        <TrendingUp size={10} /> BUY
      </span>
    );
  }
  if (signal === "SELL") {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-bold bg-destructive/10 text-destructive border border-destructive/15">
        <TrendingDown size={10} /> SELL
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-bold bg-muted text-muted-foreground border border-border/50">
      <Minus size={10} /> —
    </span>
  );
};

const overallSignal = (jones: JonesData): Signal => {
  const signals = [jones.daily.crossing, jones.weekly.crossing, jones.monthly.crossing];
  const buys = signals.filter((s) => s === "BUY").length;
  const sells = signals.filter((s) => s === "SELL").length;
  if (buys >= 2) return "BUY";
  if (sells >= 2) return "SELL";
  return "NEUTRAL";
};

const DailyJones = () => {
  const buyCount = stocksData.filter((s) => overallSignal(s.jones) === "BUY").length;
  const sellCount = stocksData.filter((s) => overallSignal(s.jones) === "SELL").length;

  return (
    <div className="min-h-screen bg-background p-3 flex flex-col gap-3">
      <AppNavbar />

      {/* Page Header */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
            <TrendingUp size={16} className="text-accent" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground tracking-tight">Daily Jones Crossover</h1>
            <p className="text-xs text-muted-foreground">Cross above = Buy · Cross below = Sell</p>
          </div>
        </div>
        <div className="flex items-center gap-5 text-xs">
          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <span className="text-success font-bold text-sm">{buyCount}</span>
              <span className="text-[10px] text-muted-foreground">Bullish</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-destructive font-bold text-sm">{sellCount}</span>
              <span className="text-[10px] text-muted-foreground">Bearish</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-foreground font-bold text-sm">{stocksData.length}</span>
              <span className="text-[10px] text-muted-foreground">Total</span>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex-1 bg-card border border-border rounded-xl panel-glow overflow-hidden"
      >
        <div className="overflow-auto scrollbar-thin h-full">
          <table className="w-full text-xs table-modern">
            <thead className="sticky top-0 z-10 bg-card">
              <tr>
                <th rowSpan={2} className="w-10">#</th>
                <th rowSpan={2}>Stock</th>
                <th rowSpan={2} className="text-right">CMP</th>
                <th colSpan={2} className="!text-center !text-primary !font-bold !border-b-primary/20">Daily Jones</th>
                <th colSpan={2} className="!text-center !text-accent !font-bold !border-b-accent/20">Weekly Jones</th>
                <th colSpan={2} className="!text-center !text-warning !font-bold !border-b-warning/20">Monthly Jones</th>
                <th rowSpan={2} className="!text-center">Overall</th>
              </tr>
              <tr>
                <th className="!text-center !text-[9px] !py-1.5">Level</th>
                <th className="!text-center !text-[9px] !py-1.5">Signal</th>
                <th className="!text-center !text-[9px] !py-1.5">Level</th>
                <th className="!text-center !text-[9px] !py-1.5">Signal</th>
                <th className="!text-center !text-[9px] !py-1.5">Level</th>
                <th className="!text-center !text-[9px] !py-1.5">Signal</th>
              </tr>
            </thead>
            <tbody>
              {stocksData.map((stock, i) => {
                const overall = overallSignal(stock.jones);
                return (
                  <tr key={stock.symbol}>
                    <td className="text-muted-foreground font-mono">{i + 1}</td>
                    <td className="font-semibold text-foreground">{stock.symbol}</td>
                    <td className="text-right font-mono text-foreground">{stock.price}</td>
                    <td className="!text-center font-mono text-primary/60">{stock.jones.daily.value}</td>
                    <td className="!text-center"><SignalBadge signal={stock.jones.daily.crossing} /></td>
                    <td className="!text-center font-mono text-accent/60">{stock.jones.weekly.value}</td>
                    <td className="!text-center"><SignalBadge signal={stock.jones.weekly.crossing} /></td>
                    <td className="!text-center font-mono text-warning/60">{stock.jones.monthly.value}</td>
                    <td className="!text-center"><SignalBadge signal={stock.jones.monthly.crossing} /></td>
                    <td className="!text-center"><SignalBadge signal={overall} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default DailyJones;
