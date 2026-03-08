import { motion } from "framer-motion";
import { Gauge } from "lucide-react";
import AppNavbar from "@/components/AppNavbar";

interface RFactorStock {
  symbol: string;
  price: string;
  change: number;
  rFactor: number;
  momentum: "Strong" | "Moderate" | "Weak";
  trend: "Bullish" | "Bearish" | "Sideways";
  sector: string;
}

const stocks: RFactorStock[] = [
  { symbol: "ADANIENT", price: "2,812", change: +4.82, rFactor: 94, momentum: "Strong", trend: "Bullish", sector: "Infrastructure" },
  { symbol: "TATAMOTORS", price: "945", change: +3.45, rFactor: 91, momentum: "Strong", trend: "Bullish", sector: "Auto" },
  { symbol: "JSWSTEEL", price: "878", change: +2.87, rFactor: 89, momentum: "Strong", trend: "Bullish", sector: "Metal" },
  { symbol: "HINDALCO", price: "545", change: +3.21, rFactor: 87, momentum: "Strong", trend: "Bullish", sector: "Metal" },
  { symbol: "TATASTEEL", price: "142", change: +3.95, rFactor: 85, momentum: "Strong", trend: "Bullish", sector: "Metal" },
  { symbol: "COALINDIA", price: "432", change: +2.45, rFactor: 82, momentum: "Moderate", trend: "Bullish", sector: "Energy" },
  { symbol: "RELIANCE", price: "2,948", change: +1.12, rFactor: 78, momentum: "Moderate", trend: "Bullish", sector: "Energy" },
  { symbol: "HDFCBANK", price: "1,686", change: +0.85, rFactor: 74, momentum: "Moderate", trend: "Bullish", sector: "Banking" },
  { symbol: "ICICIBANK", price: "1,245", change: +1.34, rFactor: 72, momentum: "Moderate", trend: "Bullish", sector: "Banking" },
  { symbol: "KOTAKBANK", price: "1,890", change: -0.18, rFactor: 68, momentum: "Moderate", trend: "Sideways", sector: "Banking" },
  { symbol: "MARUTI", price: "12,450", change: +0.42, rFactor: 65, momentum: "Moderate", trend: "Sideways", sector: "Auto" },
  { symbol: "INFY", price: "1,521", change: -0.45, rFactor: 55, momentum: "Weak", trend: "Sideways", sector: "IT" },
  { symbol: "SBIN", price: "820", change: -0.32, rFactor: 52, momentum: "Weak", trend: "Sideways", sector: "Banking" },
  { symbol: "CIPLA", price: "1,234", change: -1.98, rFactor: 48, momentum: "Weak", trend: "Sideways", sector: "Pharma" },
  { symbol: "TCS", price: "3,782", change: -0.67, rFactor: 38, momentum: "Weak", trend: "Bearish", sector: "IT" },
  { symbol: "WIPRO", price: "445", change: -3.12, rFactor: 32, momentum: "Weak", trend: "Bearish", sector: "IT" },
  { symbol: "TECHM", price: "1,312", change: -2.78, rFactor: 28, momentum: "Weak", trend: "Bearish", sector: "IT" },
  { symbol: "DRREDDY", price: "5,890", change: -2.34, rFactor: 22, momentum: "Weak", trend: "Bearish", sector: "Pharma" },
  { symbol: "APOLLOHOSP", price: "6,120", change: -1.76, rFactor: 18, momentum: "Weak", trend: "Bearish", sector: "Healthcare" },
  { symbol: "BAJFINANCE", price: "7,120", change: -1.22, rFactor: 15, momentum: "Weak", trend: "Bearish", sector: "Finance" },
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
  const avgR = Math.round(stocks.reduce((a, s) => a + s.rFactor, 0) / stocks.length);

  return (
    <div className="min-h-screen bg-background p-3 flex flex-col gap-3">
      <AppNavbar />

      {/* Page Header */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <Gauge size={16} className="text-primary" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground tracking-tight">R-Factor Analysis</h1>
            <p className="text-xs text-muted-foreground">Relative strength ranking across instruments</p>
          </div>
        </div>
        <div className="flex items-center gap-5 text-xs">
          <div className="flex flex-col items-end">
            <span className="text-muted-foreground text-[10px] uppercase tracking-wide">Avg R-Factor</span>
            <span className={`text-lg font-bold font-mono ${rFactorColor(avgR)}`}>{avgR}</span>
          </div>
          <div className="w-px h-8 bg-border" />
          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <span className="text-success font-bold text-sm">{stocks.filter(s => s.momentum === "Strong").length}</span>
              <span className="text-[10px] text-muted-foreground">Strong</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-warning font-bold text-sm">{stocks.filter(s => s.momentum === "Moderate").length}</span>
              <span className="text-[10px] text-muted-foreground">Moderate</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-destructive font-bold text-sm">{stocks.filter(s => s.momentum === "Weak").length}</span>
              <span className="text-[10px] text-muted-foreground">Weak</span>
            </div>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 px-1 text-[10px] text-muted-foreground">
        <span className="flex items-center gap-1.5"><span className="w-3 h-1.5 rounded-full bg-success" /> 80–100</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-1.5 rounded-full bg-primary" /> 60–79</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-1.5 rounded-full bg-warning" /> 40–59</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-1.5 rounded-full bg-destructive" /> 0–39</span>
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
                <th className="w-10">#</th>
                <th>Stock</th>
                <th>Sector</th>
                <th className="text-right">Price</th>
                <th className="text-right">Change %</th>
                <th className="text-center">R-Factor</th>
                <th className="text-center">Momentum</th>
                <th className="text-center">Trend</th>
              </tr>
            </thead>
            <tbody>
              {stocks.map((s, i) => (
                <tr key={s.symbol}>
                  <td className="text-muted-foreground font-mono">{i + 1}</td>
                  <td className="font-semibold text-foreground">{s.symbol}</td>
                  <td>
                    <span className="px-2 py-0.5 rounded-md bg-secondary text-secondary-foreground text-[10px]">{s.sector}</span>
                  </td>
                  <td className="text-right font-mono text-foreground">{s.price}</td>
                  <td className={`text-right font-mono font-bold ${s.change >= 0 ? "text-success" : "text-destructive"}`}>
                    {s.change >= 0 ? "+" : ""}{s.change}%
                  </td>
                  <td>
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-20 h-1.5 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${s.rFactor}%` }}
                          transition={{ duration: 0.6, delay: i * 0.03 }}
                          className={`h-full rounded-full ${rFactorBg(s.rFactor)}`}
                        />
                      </div>
                      <span className={`font-bold font-mono w-6 text-right ${rFactorColor(s.rFactor)}`}>{s.rFactor}</span>
                    </div>
                  </td>
                  <td className="text-center">
                    <span className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-bold ${
                      s.momentum === "Strong" ? "bg-success/10 text-success" :
                      s.momentum === "Moderate" ? "bg-warning/10 text-warning" :
                      "bg-destructive/10 text-destructive"
                    }`}>
                      {s.momentum}
                    </span>
                  </td>
                  <td className="text-center">
                    <span className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-bold ${
                      s.trend === "Bullish" ? "bg-success/10 text-success" :
                      s.trend === "Bearish" ? "bg-destructive/10 text-destructive" :
                      "bg-warning/10 text-warning"
                    }`}>
                      {s.trend}
                    </span>
                  </td>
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
