import PanelWrapper from "./PanelWrapper";
import { TrendingUp } from "lucide-react";

const sectors = [
  { name: "NIFTY BANK", change: +1.24, value: "46,892", strength: 82, flow: "+₹1,240Cr" },
  { name: "NIFTY IT", change: -0.67, value: "34,210", strength: 35, flow: "-₹890Cr" },
  { name: "NIFTY PHARMA", change: +0.89, value: "18,450", strength: 71, flow: "+₹560Cr" },
  { name: "NIFTY METAL", change: +2.14, value: "8,320", strength: 91, flow: "+₹2,100Cr" },
  { name: "NIFTY AUTO", change: -0.32, value: "22,110", strength: 44, flow: "-₹320Cr" },
  { name: "NIFTY FMCG", change: +0.15, value: "55,890", strength: 55, flow: "+₹180Cr" },
  { name: "NIFTY ENERGY", change: +1.78, value: "38,770", strength: 78, flow: "+₹1,560Cr" },
  { name: "NIFTY REALTY", change: -1.12, value: "910", strength: 28, flow: "-₹450Cr" },
  { name: "NIFTY MEDIA", change: -0.45, value: "2,130", strength: 39, flow: "-₹120Cr" },
  { name: "NIFTY INFRA", change: +0.56, value: "6,450", strength: 62, flow: "+₹340Cr" },
];

const SectorPanel = () => {
  return (
    <PanelWrapper title="Sector Rotation" icon={<TrendingUp size={14} />}>
      <table className="w-full">
        <thead>
          <tr className="text-muted-foreground text-[10px] uppercase">
            <th className="text-left pb-2">Sector</th>
            <th className="text-right pb-2">Index</th>
            <th className="text-right pb-2">Chg%</th>
            <th className="text-right pb-2">Strength</th>
            <th className="text-right pb-2">Inst. Flow</th>
          </tr>
        </thead>
        <tbody>
          {sectors.map((s) => (
            <tr key={s.name} className="border-t border-border/50 hover:bg-secondary/30 transition-colors">
              <td className="py-1.5 font-medium text-foreground">{s.name}</td>
              <td className="text-right text-secondary-foreground">{s.value}</td>
              <td className={`text-right font-semibold ${s.change >= 0 ? "text-gain" : "text-loss"}`}>
                {s.change >= 0 ? "+" : ""}{s.change}%
              </td>
              <td className="text-right">
                <div className="flex items-center justify-end gap-1">
                  <div className="w-12 h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${s.strength > 60 ? "bg-success" : s.strength > 40 ? "bg-warning" : "bg-destructive"}`}
                      style={{ width: `${s.strength}%` }}
                    />
                  </div>
                  <span className="text-muted-foreground w-6 text-right">{s.strength}</span>
                </div>
              </td>
              <td className={`text-right ${s.flow.startsWith("+") ? "text-gain" : "text-loss"}`}>{s.flow}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </PanelWrapper>
  );
};

export default SectorPanel;
