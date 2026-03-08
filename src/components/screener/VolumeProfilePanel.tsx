import PanelWrapper from "./PanelWrapper";
import { Activity } from "lucide-react";

const data = [
  { symbol: "RELIANCE", vwap: "2,948", vol: "12.4M", relVol: 1.8, hvn: "2,945", lvn: "2,960", delta: "+2.1M" },
  { symbol: "TCS", vwap: "3,782", vol: "5.6M", relVol: 0.7, hvn: "3,780", lvn: "3,795", delta: "-1.2M" },
  { symbol: "HDFCBANK", vwap: "1,686", vol: "18.2M", relVol: 2.3, hvn: "1,685", lvn: "1,678", delta: "+5.4M" },
  { symbol: "ICICIBANK", vwap: "1,246", vol: "14.8M", relVol: 1.5, hvn: "1,245", lvn: "1,252", delta: "+3.2M" },
  { symbol: "INFY", vwap: "1,521", vol: "8.9M", relVol: 1.1, hvn: "1,520", lvn: "1,528", delta: "+0.8M" },
  { symbol: "SBIN", vwap: "821", vol: "22.1M", relVol: 1.9, hvn: "820", lvn: "815", delta: "-4.1M" },
  { symbol: "TATAMOTORS", vwap: "945", vol: "15.3M", relVol: 2.6, hvn: "944", lvn: "950", delta: "+6.2M" },
  { symbol: "ADANIENT", vwap: "2,780", vol: "9.1M", relVol: 3.1, hvn: "2,778", lvn: "2,790", delta: "+4.5M" },
];

const VolumeProfilePanel = () => {
  return (
    <PanelWrapper title="Volume Profile" icon={<Activity size={14} />}>
      <table className="w-full">
        <thead>
          <tr className="text-muted-foreground text-[10px] uppercase">
            <th className="text-left pb-2">Symbol</th>
            <th className="text-right pb-2">VWAP</th>
            <th className="text-right pb-2">Volume</th>
            <th className="text-right pb-2">Rel.Vol</th>
            <th className="text-right pb-2">HVN</th>
            <th className="text-right pb-2">LVN</th>
            <th className="text-right pb-2">Delta</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d) => (
            <tr key={d.symbol} className="border-t border-border/50 hover:bg-secondary/30 transition-colors">
              <td className="py-1.5 font-medium text-foreground">{d.symbol}</td>
              <td className="text-right text-accent">{d.vwap}</td>
              <td className="text-right text-secondary-foreground">{d.vol}</td>
              <td className="text-right">
                <span className={`font-semibold ${d.relVol >= 2 ? "text-gain" : d.relVol >= 1 ? "text-warning" : "text-loss"}`}>
                  {d.relVol}x
                </span>
              </td>
              <td className="text-right text-secondary-foreground">{d.hvn}</td>
              <td className="text-right text-secondary-foreground">{d.lvn}</td>
              <td className={`text-right font-semibold ${d.delta.startsWith("+") ? "text-gain" : "text-loss"}`}>{d.delta}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </PanelWrapper>
  );
};

export default VolumeProfilePanel;
