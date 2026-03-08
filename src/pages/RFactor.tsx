import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Gauge } from "lucide-react";

interface RFactorStock {
  symbol: string;
  price: string;
  rFactor: number;
  rs: number;
  momentum: "Strong" | "Moderate" | "Weak";
  trend: "Bullish" | "Bearish" | "Sideways";
  sector: string;
}

const stocks: RFactorStock[] = [
  { symbol: "ADANIENT", price: "2,812", rFactor: 94, rs: 88, momentum: "Strong", trend: "Bullish", sector: "Infrastructure" },
  { symbol: "TATAMOTORS", price: "945", rFactor: 91, rs: 85, momentum: "Strong", trend: "Bullish", sector: "Auto" },
  { symbol: "JSWSTEEL", price: "878", rFactor: 89, rs: 82, momentum: "Strong", trend: "Bullish", sector: "Metal" },
  { symbol: "HINDALCO", price: "545", rFactor: 87, rs: 80, momentum: "Strong", trend: "Bullish", sector: "Metal" },
  { symbol: "TATASTEEL", price: "142", rFactor: 85, rs: 78, momentum: "Strong", trend: "Bullish", sector: "Metal" },
  { symbol: "COALINDIA", price: "432", rFactor: 82, rs: 76, momentum: "Moderate", trend: "Bullish", sector: "Energy" },
  { symbol: "RELIANCE", price: "2,948", rFactor: 78, rs: 72, momentum: "Moderate", trend: "Bullish", sector: "Energy" },
  { symbol: "HDFCBANK", price: "1,686", rFactor: 74, rs: 68, momentum: "Moderate", trend: "Bullish", sector: "Banking" },
  { symbol: "ICICIBANK", price: "1,245", rFactor: 72, rs: 65, momentum: "Moderate", trend: "Bullish", sector: "Banking" },
  { symbol: "KOTAKBANK", price: "1,890", rFactor: 68, rs: 62, momentum: "Moderate", trend: "Sideways", sector: "Banking" },
  { symbol: "MARUTI", price: "12,450", rFactor: 65, rs: 58, momentum: "Moderate", trend: "Sideways", sector: "Auto" },
  { symbol: "INFY", price: "1,521", rFactor: 55, rs: 48, momentum: "Weak", trend: "Sideways", sector: "IT" },
  { symbol: "SBIN", price: "820", rFactor: 52, rs: 45, momentum: "Weak", trend: "Sideways", sector: "Banking" },
  { symbol: "CIPLA", price: "1,234", rFactor: 48, rs: 42, momentum: "Weak", trend: "Sideways", sector: "Pharma" },
  { symbol: "TCS", price: "3,782", rFactor: 38, rs: 32, momentum: "Weak", trend: "Bearish", sector: "IT" },
  { symbol: "WIPRO", price: "445", rFactor: 32, rs: 28, momentum: "Weak", trend: "Bearish", sector: "IT" },
  { symbol: "TECHM", price: "1,312", rFactor: 28, rs: 24, momentum: "Weak", trend: "Bearish", sector: "IT" },
  { symbol: "DRREDDY", price: "5,890", rFactor: 22, rs: 18, momentum: "Weak", trend: "Bearish", sector: "Pharma" },
  { symbol: "APOLLOHOSP", price: "6,120", rFactor: 18, rs: 15, momentum: "Weak", trend: "Bearish", sector: "Healthcare" },
  { symbol: "BAJFINANCE", price: "7,120", rFactor: 15, rs: 12, momentum: "Weak", trend: "Bearish", sector: "Finance" },
];

const rFactorColor = (r: number) => {
  if (r >= 80) return "text-success";
  if (r >= 60) return "text-primary";
  if (r >= 40) return "text-warning";
  return "text-destructive";
};

const rFactorBg = (r: number) => {
  if (r >= 80) return "bg-success";
  if (r >= 60) return "bg-primary";
  if (r >= 40) return "bg-warning";
  return "bg-destructive";
};

const momentumColor = (m: string) => m === "Strong" ? "text-success" : m === "Moderate" ? "text-warning" : "text-destructive";
const trendColor = (t: string) => t === "Bullish" ? "text-success" : t === "Bearish" ? "text-destructive" : "text-warning";

const RFactor = () => {
  const navigate = useNavigate();
  const avgR = Math.round(stocks.reduce((a, s) => a + s.rFactor, 0) / stocks.length);

  return (
    <div className="min-h-screen bg-background p-2 flex flex-col gap-2">
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between px-4 py-2 bg-card border border-border rounded-md"
      >
        <div className="flex items-center gap-3">
          <button onClick={() => navigate("/")} className="text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={18} />
          </button>
          <Gauge size={16} className="text-primary" />
          <h1 className="font-sans text-sm font-bold text-foreground tracking-wide">R-FACTOR</h1>
          <span className="px-2 py-0.5 text-[10px] font-bold bg-primary/10 text-primary rounded">RELATIVE STRENGTH</span>
        </div>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span>Market R-Factor: <span className={`font-bold ${rFactorColor(avgR)}`}>{avgR}</span></span>
          <span>Strong: <span className="text-success font-bold">{stocks.filter(s => s.momentum === "Strong").length}</span></span>
          <span>Weak: <span className="text-destructive font-bold">{stocks.filter(s => s.momentum === "Weak").length}</span></span>
        </div>
      </motion.header>

      {/* R-Factor Scale Legend */}
      <div className="flex items-center gap-2 px-4 py-2 text-[10px] text-muted-foreground">
        <span>R-Factor Scale:</span>
        <span className="flex items-center gap-1"><span className="w-3 h-2 rounded-sm bg-success inline-block" /> 80-100 Strong</span>
        <span className="flex items-center gap-1"><span className="w-3 h-2 rounded-sm bg-primary inline-block" /> 60-79 Good</span>
        <span className="flex items-center gap-1"><span className="w-3 h-2 rounded-sm bg-warning inline-block" /> 40-59 Moderate</span>
        <span className="flex items-center gap-1"><span className="w-3 h-2 rounded-sm bg-destructive inline-block" /> 0-39 Weak</span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex-1 bg-card border border-border rounded-md panel-glow overflow-hidden"
      >
        <div className="overflow-auto scrollbar-thin h-full">
          <table className="w-full text-xs">
            <thead className="sticky top-0 z-10 bg-secondary/80 backdrop-blur-sm">
              <tr className="text-muted-foreground text-[10px] uppercase tracking-wider">
                <th className="text-left px-4 py-3 border-b border-border">#</th>
                <th className="text-left px-4 py-3 border-b border-border">Stock</th>
                <th className="text-left px-4 py-3 border-b border-border">Sector</th>
                <th className="text-right px-4 py-3 border-b border-border">Price</th>
                <th className="text-center px-4 py-3 border-b border-border">R-Factor</th>
                <th className="text-center px-4 py-3 border-b border-border">RS Rating</th>
                <th className="text-center px-4 py-3 border-b border-border">Momentum</th>
                <th className="text-center px-4 py-3 border-b border-border">Trend</th>
              </tr>
            </thead>
            <tbody>
              {stocks.map((s, i) => (
                <tr key={s.symbol} className="border-b border-border/30 hover:bg-secondary/20 transition-colors">
                  <td className="px-4 py-2.5 text-muted-foreground">{i + 1}</td>
                  <td className="px-4 py-2.5 font-semibold text-foreground">{s.symbol}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{s.sector}</td>
                  <td className="px-4 py-2.5 text-right font-mono text-foreground">{s.price}</td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${rFactorBg(s.rFactor)}`} style={{ width: `${s.rFactor}%` }} />
                      </div>
                      <span className={`font-bold ${rFactorColor(s.rFactor)}`}>{s.rFactor}</span>
                    </div>
                  </td>
                  <td className={`px-4 py-2.5 text-center font-bold ${rFactorColor(s.rs)}`}>{s.rs}</td>
                  <td className={`px-4 py-2.5 text-center font-semibold ${momentumColor(s.momentum)}`}>{s.momentum}</td>
                  <td className={`px-4 py-2.5 text-center font-semibold ${trendColor(s.trend)}`}>{s.trend}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default RFactor;
