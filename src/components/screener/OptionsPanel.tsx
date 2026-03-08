import PanelWrapper from "./PanelWrapper";
import { Layers } from "lucide-react";

const optionsData = [
  { symbol: "NIFTY 22500 CE", ltp: "145.20", chg: +12.5, oi: "1.2Cr", oiChg: "+8.2L", iv: "14.2", vol: "45.2K", pcr: "—" },
  { symbol: "NIFTY 22500 PE", ltp: "98.40", chg: -8.3, oi: "95L", oiChg: "-4.1L", iv: "15.8", vol: "38.1K", pcr: "—" },
  { symbol: "NIFTY 22400 CE", ltp: "210.50", chg: +18.2, oi: "88L", oiChg: "+12.4L", iv: "13.1", vol: "52.3K", pcr: "—" },
  { symbol: "NIFTY 22600 PE", ltp: "185.80", chg: -15.1, oi: "1.1Cr", oiChg: "+6.8L", iv: "16.4", vol: "41.7K", pcr: "—" },
  { symbol: "BNKN 46800 CE", ltp: "320.00", chg: +22.8, oi: "42L", oiChg: "+5.2L", iv: "18.2", vol: "28.4K", pcr: "—" },
  { symbol: "BNKN 46800 PE", ltp: "265.40", chg: -18.4, oi: "38L", oiChg: "-2.8L", iv: "19.5", vol: "24.1K", pcr: "—" },
  { symbol: "BNKN 47000 CE", ltp: "180.20", chg: +9.6, oi: "55L", oiChg: "+8.9L", iv: "17.8", vol: "33.6K", pcr: "—" },
  { symbol: "BNKN 46500 PE", ltp: "120.60", chg: -5.2, oi: "72L", oiChg: "+11.2L", iv: "20.1", vol: "29.8K", pcr: "—" },
];

// Calculate PCR for NIFTY & BANKNIFTY
const niftyPCR = "0.79";
const bankPCR = "0.90";

const OptionsPanel = () => {
  return (
    <PanelWrapper
      title="Options Flow"
      icon={<Layers size={14} />}
      headerRight={
        <div className="flex gap-3 text-[10px]">
          <span className="text-muted-foreground">NIFTY PCR: <span className="text-accent font-semibold">{niftyPCR}</span></span>
          <span className="text-muted-foreground">BANK PCR: <span className="text-accent font-semibold">{bankPCR}</span></span>
        </div>
      }
    >
      <table className="w-full">
        <thead>
          <tr className="text-muted-foreground text-[10px] uppercase">
            <th className="text-left pb-2">Contract</th>
            <th className="text-right pb-2">LTP</th>
            <th className="text-right pb-2">Chg%</th>
            <th className="text-right pb-2">OI</th>
            <th className="text-right pb-2">OI Chg</th>
            <th className="text-right pb-2">IV</th>
            <th className="text-right pb-2">Vol</th>
          </tr>
        </thead>
        <tbody>
          {optionsData.map((o, i) => (
            <tr key={i} className="border-t border-border/50 hover:bg-secondary/30 transition-colors">
              <td className="py-1.5 font-medium text-foreground">{o.symbol}</td>
              <td className="text-right text-foreground">{o.ltp}</td>
              <td className={`text-right font-semibold ${o.chg >= 0 ? "text-gain" : "text-loss"}`}>
                {o.chg >= 0 ? "+" : ""}{o.chg}%
              </td>
              <td className="text-right text-secondary-foreground">{o.oi}</td>
              <td className={`text-right ${o.oiChg.startsWith("+") ? "text-gain" : "text-loss"}`}>{o.oiChg}</td>
              <td className="text-right text-warning">{o.iv}</td>
              <td className="text-right text-secondary-foreground">{o.vol}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </PanelWrapper>
  );
};

export default OptionsPanel;
