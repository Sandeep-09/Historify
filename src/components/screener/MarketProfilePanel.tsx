import PanelWrapper from "./PanelWrapper";
import { BarChart3 } from "lucide-react";

const profiles = [
  { symbol: "NIFTY", poc: "22,450", val: "22,380-22,520", ib: "22,410-22,490", type: "Normal", bias: "Bullish" },
  { symbol: "BANKNIFTY", poc: "46,820", val: "46,710-46,930", ib: "46,780-46,860", type: "Trend", bias: "Bullish" },
  { symbol: "RELIANCE", poc: "2,945", val: "2,932-2,958", ib: "2,940-2,950", type: "Double", bias: "Neutral" },
  { symbol: "TCS", poc: "3,780", val: "3,765-3,795", ib: "3,772-3,788", type: "P-Shape", bias: "Bearish" },
  { symbol: "HDFCBANK", poc: "1,685", val: "1,678-1,692", ib: "1,681-1,689", type: "B-Shape", bias: "Bullish" },
  { symbol: "INFY", poc: "1,520", val: "1,512-1,528", ib: "1,516-1,524", type: "Normal", bias: "Neutral" },
  { symbol: "ICICIBANK", poc: "1,245", val: "1,238-1,252", ib: "1,241-1,249", type: "Trend", bias: "Bullish" },
  { symbol: "SBIN", poc: "820", val: "815-825", ib: "817-823", type: "Double", bias: "Bearish" },
];

const biasColor = (b: string) => b === "Bullish" ? "text-gain" : b === "Bearish" ? "text-loss" : "text-warning";

const MarketProfilePanel = () => {
  return (
    <PanelWrapper title="Market Profile" icon={<BarChart3 size={14} />}>
      <table className="w-full">
        <thead>
          <tr className="text-muted-foreground text-[10px] uppercase">
            <th className="text-left pb-2">Symbol</th>
            <th className="text-right pb-2">POC</th>
            <th className="text-right pb-2">Value Area</th>
            <th className="text-right pb-2">IB Range</th>
            <th className="text-center pb-2">Type</th>
            <th className="text-center pb-2">Bias</th>
          </tr>
        </thead>
        <tbody>
          {profiles.map((p) => (
            <tr key={p.symbol} className="border-t border-border/50 hover:bg-secondary/30 transition-colors">
              <td className="py-1.5 font-medium text-foreground">{p.symbol}</td>
              <td className="text-right text-accent">{p.poc}</td>
              <td className="text-right text-secondary-foreground">{p.val}</td>
              <td className="text-right text-secondary-foreground">{p.ib}</td>
              <td className="text-center">
                <span className="px-1.5 py-0.5 rounded bg-secondary text-secondary-foreground">{p.type}</span>
              </td>
              <td className={`text-center font-semibold ${biasColor(p.bias)}`}>{p.bias}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </PanelWrapper>
  );
};

export default MarketProfilePanel;
