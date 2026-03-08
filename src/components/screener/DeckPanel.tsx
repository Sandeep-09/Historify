import PanelWrapper from "./PanelWrapper";
import { ClipboardCheck, AlertTriangle, CheckCircle2, Clock } from "lucide-react";

const checklistItems = [
  { label: "Pre-market gap analysis", status: "done", note: "Gap up 0.4% — within normal range" },
  { label: "FII/DII flow check", status: "done", note: "FII: +₹1,820Cr | DII: -₹420Cr" },
  { label: "Sector rotation confirmed", status: "done", note: "Metal & Energy leading, IT lagging" },
  { label: "Key levels marked", status: "active", note: "NIFTY: 22,380 support | 22,520 resistance" },
  { label: "Options OI buildup review", status: "active", note: "Max OI at 22500CE & 22400PE" },
  { label: "Global cues alignment", status: "done", note: "SGX +0.3%, DXY stable at 104.2" },
  { label: "News/Event catalyst scan", status: "pending", note: "RBI policy at 10:00 AM" },
  { label: "Risk parameters set", status: "pending", note: "Max drawdown: 1.5% per trade" },
];

const statusIcon = (s: string) => {
  if (s === "done") return <CheckCircle2 size={12} className="text-success" />;
  if (s === "active") return <Clock size={12} className="text-warning" />;
  return <AlertTriangle size={12} className="text-muted-foreground" />;
};

const DeckPanel = () => {
  const done = checklistItems.filter(c => c.status === "done").length;
  const total = checklistItems.length;

  return (
    <PanelWrapper
      title="Trading Deck & Checklist"
      icon={<ClipboardCheck size={14} />}
      headerRight={
        <span className="text-[10px] text-muted-foreground">
          {done}/{total} complete
        </span>
      }
    >
      <div className="mb-2">
        <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
          <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${(done / total) * 100}%` }} />
        </div>
      </div>
      <div className="space-y-1">
        {checklistItems.map((item, i) => (
          <div
            key={i}
            className={`flex items-start gap-2 p-1.5 rounded transition-colors ${
              item.status === "active" ? "bg-warning/5 border border-warning/20" :
              item.status === "done" ? "opacity-70" : "opacity-50"
            }`}
          >
            <div className="mt-0.5">{statusIcon(item.status)}</div>
            <div className="flex-1">
              <div className="font-medium text-foreground">{item.label}</div>
              <div className="text-muted-foreground text-[10px]">{item.note}</div>
            </div>
          </div>
        ))}
      </div>
    </PanelWrapper>
  );
};

export default DeckPanel;
