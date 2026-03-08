import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, TrendingUp, TrendingDown, Minus } from "lucide-react";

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
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-success/15 text-success border border-success/20">
        <TrendingUp size={10} /> BUY
      </span>
    );
  }
  if (signal === "SELL") {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-destructive/15 text-destructive border border-destructive/20">
        <TrendingDown size={10} /> SELL
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-muted text-muted-foreground border border-border">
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
  const navigate = useNavigate();
  const buyCount = stocksData.filter((s) => overallSignal(s.jones) === "BUY").length;
  const sellCount = stocksData.filter((s) => overallSignal(s.jones) === "SELL").length;

  return (
    <div className="min-h-screen bg-background p-2 flex flex-col gap-2">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between px-4 py-2 bg-card border border-border rounded-md"
      >
        <div className="flex items-center gap-3">
          <button onClick={() => navigate("/")} className="text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={18} />
          </button>
          <h1 className="font-sans text-sm font-bold text-foreground tracking-wide">DAILY JONES</h1>
          <span className="px-2 py-0.5 text-[10px] font-bold bg-accent/10 text-accent rounded">CROSSOVER SIGNALS</span>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <span className="text-muted-foreground">
            Bullish: <span className="text-success font-bold">{buyCount}</span>
          </span>
          <span className="text-muted-foreground">
            Bearish: <span className="text-destructive font-bold">{sellCount}</span>
          </span>
          <span className="text-muted-foreground">
            Total: <span className="text-foreground font-bold">{stocksData.length}</span>
          </span>
        </div>
      </motion.header>

      {/* Legend */}
      <div className="flex items-center gap-6 px-4 py-2 text-[10px] text-muted-foreground">
        <span>Signal Logic: <span className="text-foreground">Price crossing above Jones = </span><span className="text-success font-bold">BUY</span> <span className="text-foreground">| Price crossing below Jones = </span><span className="text-destructive font-bold">SELL</span></span>
      </div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex-1 bg-card border border-border rounded-md panel-glow overflow-hidden"
      >
        <div className="overflow-auto scrollbar-thin h-full">
          <table className="w-full text-xs">
            <thead className="sticky top-0 z-10 bg-secondary/80 backdrop-blur-sm">
              <tr>
                <th className="text-left px-4 py-3 text-muted-foreground text-[10px] uppercase tracking-wider border-b border-border" rowSpan={2}>#</th>
                <th className="text-left px-4 py-3 text-muted-foreground text-[10px] uppercase tracking-wider border-b border-border" rowSpan={2}>Stock</th>
                <th className="text-right px-4 py-3 text-muted-foreground text-[10px] uppercase tracking-wider border-b border-border" rowSpan={2}>CMP</th>
                <th className="text-center px-4 py-2 text-primary text-[10px] uppercase tracking-wider border-b border-border font-bold" colSpan={2}>Daily Jones</th>
                <th className="text-center px-4 py-2 text-accent text-[10px] uppercase tracking-wider border-b border-border font-bold" colSpan={2}>Weekly Jones</th>
                <th className="text-center px-4 py-2 text-warning text-[10px] uppercase tracking-wider border-b border-border font-bold" colSpan={2}>Monthly Jones</th>
                <th className="text-center px-4 py-3 text-muted-foreground text-[10px] uppercase tracking-wider border-b border-border" rowSpan={2}>Overall</th>
              </tr>
              <tr>
                <th className="text-center px-3 py-1.5 text-muted-foreground text-[9px] border-b border-border">Level</th>
                <th className="text-center px-3 py-1.5 text-muted-foreground text-[9px] border-b border-border">Signal</th>
                <th className="text-center px-3 py-1.5 text-muted-foreground text-[9px] border-b border-border">Level</th>
                <th className="text-center px-3 py-1.5 text-muted-foreground text-[9px] border-b border-border">Signal</th>
                <th className="text-center px-3 py-1.5 text-muted-foreground text-[9px] border-b border-border">Level</th>
                <th className="text-center px-3 py-1.5 text-muted-foreground text-[9px] border-b border-border">Signal</th>
              </tr>
            </thead>
            <tbody>
              {stocksData.map((stock, i) => {
                const overall = overallSignal(stock.jones);
                return (
                  <tr
                    key={stock.symbol}
                    className={`border-b border-border/30 hover:bg-secondary/20 transition-colors ${
                      overall === "BUY" ? "hover:bg-success/5" : overall === "SELL" ? "hover:bg-destructive/5" : ""
                    }`}
                  >
                    <td className="px-4 py-2.5 text-muted-foreground">{i + 1}</td>
                    <td className="px-4 py-2.5 font-semibold text-foreground">{stock.symbol}</td>
                    <td className="px-4 py-2.5 text-right font-mono text-foreground">{stock.price}</td>
                    <td className="px-3 py-2.5 text-center font-mono text-primary/70">{stock.jones.daily.value}</td>
                    <td className="px-3 py-2.5 text-center"><SignalBadge signal={stock.jones.daily.crossing} /></td>
                    <td className="px-3 py-2.5 text-center font-mono text-accent/70">{stock.jones.weekly.value}</td>
                    <td className="px-3 py-2.5 text-center"><SignalBadge signal={stock.jones.weekly.crossing} /></td>
                    <td className="px-3 py-2.5 text-center font-mono text-warning/70">{stock.jones.monthly.value}</td>
                    <td className="px-3 py-2.5 text-center"><SignalBadge signal={stock.jones.monthly.crossing} /></td>
                    <td className="px-4 py-2.5 text-center">
                      <SignalBadge signal={overall} />
                    </td>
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
