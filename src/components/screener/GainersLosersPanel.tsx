import PanelWrapper from "./PanelWrapper";
import { ArrowUpDown } from "lucide-react";
import { useState } from "react";

const gainers = [
  { symbol: "ADANIENT", price: "2,812", chg: +4.82, vol: "9.1M" },
  { symbol: "TATASTEEL", price: "142.50", chg: +3.95, vol: "32.4M" },
  { symbol: "HINDALCO", price: "545.20", chg: +3.21, vol: "14.8M" },
  { symbol: "JSWSTEEL", price: "878.40", chg: +2.87, vol: "8.2M" },
  { symbol: "COALINDIA", price: "432.10", chg: +2.45, vol: "11.6M" },
];

const losers = [
  { symbol: "WIPRO", price: "445.80", chg: -3.12, vol: "7.8M" },
  { symbol: "TECHM", price: "1,312", chg: -2.78, vol: "5.4M" },
  { symbol: "DRREDDY", price: "5,890", chg: -2.34, vol: "1.2M" },
  { symbol: "CIPLA", price: "1,234", chg: -1.98, vol: "3.6M" },
  { symbol: "APOLLOHOSP", price: "6,120", chg: -1.76, vol: "0.9M" },
];

const GainersLosersPanel = () => {
  const [tab, setTab] = useState<"gainers" | "losers">("gainers");
  const data = tab === "gainers" ? gainers : losers;

  return (
    <PanelWrapper title="Top Movers" icon={<ArrowUpDown size={14} />}>
      <div className="flex gap-1 mb-2">
        <button
          onClick={() => setTab("gainers")}
          className={`px-3 py-1 rounded text-[10px] font-bold transition-colors ${tab === "gainers" ? "bg-success/20 text-success" : "bg-secondary text-muted-foreground"}`}
        >
          GAINERS
        </button>
        <button
          onClick={() => setTab("losers")}
          className={`px-3 py-1 rounded text-[10px] font-bold transition-colors ${tab === "losers" ? "bg-destructive/20 text-destructive" : "bg-secondary text-muted-foreground"}`}
        >
          LOSERS
        </button>
      </div>
      <table className="w-full">
        <thead>
          <tr className="text-muted-foreground text-[10px] uppercase">
            <th className="text-left pb-2">#</th>
            <th className="text-left pb-2">Symbol</th>
            <th className="text-right pb-2">Price</th>
            <th className="text-right pb-2">Chg%</th>
            <th className="text-right pb-2">Volume</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d, i) => (
            <tr key={d.symbol} className="border-t border-border/50 hover:bg-secondary/30 transition-colors">
              <td className="py-1.5 text-muted-foreground">{i + 1}</td>
              <td className="font-medium text-foreground">{d.symbol}</td>
              <td className="text-right text-foreground">{d.price}</td>
              <td className={`text-right font-bold ${d.chg >= 0 ? "text-gain" : "text-loss"}`}>
                {d.chg >= 0 ? "+" : ""}{d.chg}%
              </td>
              <td className="text-right text-secondary-foreground">{d.vol}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </PanelWrapper>
  );
};

export default GainersLosersPanel;
