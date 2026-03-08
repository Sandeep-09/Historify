import PanelWrapper from "./PanelWrapper";
import { Zap } from "lucide-react";

const trades = [
  { time: "14:32:18", symbol: "RELIANCE", side: "BUY", qty: "2,50,000", price: "2,948.50", value: "₹73.7Cr", venue: "NSE" },
  { time: "14:31:45", symbol: "HDFCBANK", side: "BUY", qty: "5,00,000", price: "1,686.20", value: "₹84.3Cr", venue: "NSE" },
  { time: "14:30:12", symbol: "TCS", side: "SELL", qty: "1,80,000", price: "3,782.00", value: "₹68.1Cr", venue: "BSE" },
  { time: "14:29:55", symbol: "ICICIBANK", side: "BUY", qty: "4,20,000", price: "1,245.80", value: "₹52.3Cr", venue: "NSE" },
  { time: "14:28:30", symbol: "SBIN", side: "SELL", qty: "6,00,000", price: "820.50", value: "₹49.2Cr", venue: "NSE" },
  { time: "14:27:18", symbol: "INFY", side: "BUY", qty: "3,50,000", price: "1,521.00", value: "₹53.2Cr", venue: "BSE" },
  { time: "14:26:02", symbol: "ADANIENT", side: "BUY", qty: "1,20,000", price: "2,780.00", value: "₹33.4Cr", venue: "NSE" },
  { time: "14:25:44", symbol: "TATAMOTORS", side: "SELL", qty: "3,80,000", price: "945.00", value: "₹35.9Cr", venue: "NSE" },
  { time: "14:24:10", symbol: "BAJFINANCE", side: "BUY", qty: "90,000", price: "7,120.00", value: "₹64.1Cr", venue: "BSE" },
  { time: "14:23:38", symbol: "KOTAKBANK", side: "SELL", qty: "2,10,000", price: "1,890.00", value: "₹39.7Cr", venue: "NSE" },
];

const BigTradePanel = () => {
  return (
    <PanelWrapper title="Block / Big Trades" icon={<Zap size={14} />}>
      <table className="w-full">
        <thead>
          <tr className="text-muted-foreground text-[10px] uppercase">
            <th className="text-left pb-2">Time</th>
            <th className="text-left pb-2">Symbol</th>
            <th className="text-center pb-2">Side</th>
            <th className="text-right pb-2">Qty</th>
            <th className="text-right pb-2">Price</th>
            <th className="text-right pb-2">Value</th>
            <th className="text-center pb-2">Venue</th>
          </tr>
        </thead>
        <tbody>
          {trades.map((t, i) => (
            <tr key={i} className="border-t border-border/50 hover:bg-secondary/30 transition-colors">
              <td className="py-1.5 text-muted-foreground">{t.time}</td>
              <td className="font-medium text-foreground">{t.symbol}</td>
              <td className="text-center">
                <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${t.side === "BUY" ? "bg-gain text-success" : "bg-loss text-destructive"}`}>
                  {t.side}
                </span>
              </td>
              <td className="text-right text-secondary-foreground">{t.qty}</td>
              <td className="text-right text-foreground">{t.price}</td>
              <td className="text-right font-semibold text-accent">{t.value}</td>
              <td className="text-center text-muted-foreground">{t.venue}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </PanelWrapper>
  );
};

export default BigTradePanel;
