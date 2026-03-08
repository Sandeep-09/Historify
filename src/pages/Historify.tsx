import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Download, Calendar, Clock, Database, Plus, X, Search } from "lucide-react";
import { format } from "date-fns";
import AppNavbar from "@/components/AppNavbar";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

type Timeframe = "1min" | "5min" | "15min" | "30min" | "1hr" | "4hr" | "1day";
type Preset = "1D" | "5D" | "1M" | "3M" | "6M" | "1Y" | "3Y" | "5Y" | "Custom";

interface AddedStock {
  symbol: string;
  name: string;
}

const timeframes: { value: Timeframe; label: string }[] = [
  { value: "1min", label: "1 Min" },
  { value: "5min", label: "5 Min" },
  { value: "15min", label: "15 Min" },
  { value: "30min", label: "30 Min" },
  { value: "1hr", label: "1 Hour" },
  { value: "4hr", label: "4 Hour" },
  { value: "1day", label: "1 Day" },
];

const presets: { value: Preset; label: string }[] = [
  { value: "1D", label: "1D" },
  { value: "5D", label: "5D" },
  { value: "1M", label: "1M" },
  { value: "3M", label: "3M" },
  { value: "6M", label: "6M" },
  { value: "1Y", label: "1Y" },
  { value: "3Y", label: "3Y" },
  { value: "5Y", label: "5Y" },
  { value: "Custom", label: "Custom" },
];

const formatDate = (date: Date) => date.toISOString().split("T")[0];

const getPresetDates = (preset: Preset): { from: Date; to: Date } => {
  const to = new Date();
  const from = new Date();
  switch (preset) {
    case "1D": from.setDate(to.getDate() - 1); break;
    case "5D": from.setDate(to.getDate() - 5); break;
    case "1M": from.setMonth(to.getMonth() - 1); break;
    case "3M": from.setMonth(to.getMonth() - 3); break;
    case "6M": from.setMonth(to.getMonth() - 6); break;
    case "1Y": from.setFullYear(to.getFullYear() - 1); break;
    case "3Y": from.setFullYear(to.getFullYear() - 3); break;
    case "5Y": from.setFullYear(to.getFullYear() - 5); break;
    default: break;
  }
  return { from, to };
};

const Historify = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState<Timeframe>("1day");
  const [selectedPreset, setSelectedPreset] = useState<Preset>("1M");
  const [customFrom, setCustomFrom] = useState<Date | undefined>(new Date(Date.now() - 30 * 86400000));
  const [customTo, setCustomTo] = useState<Date | undefined>(new Date());
  const [stockInput, setStockInput] = useState("");
  const [addedStocks, setAddedStocks] = useState<AddedStock[]>([]);
  const [selectedStocks, setSelectedStocks] = useState<Set<string>>(new Set());
  const [downloading, setDownloading] = useState<string | null>(null);

  const dates = selectedPreset === "Custom"
    ? { from: customFrom || new Date(), to: customTo || new Date() }
    : getPresetDates(selectedPreset);

  const addStock = () => {
    const symbol = stockInput.trim().toUpperCase();
    if (!symbol) return;
    if (addedStocks.find((s) => s.symbol === symbol)) return;
    setAddedStocks((prev) => [...prev, { symbol, name: symbol }]);
    setSelectedStocks((prev) => new Set(prev).add(symbol));
    setStockInput("");
  };

  const removeStock = (symbol: string) => {
    setAddedStocks((prev) => prev.filter((s) => s.symbol !== symbol));
    setSelectedStocks((prev) => {
      const next = new Set(prev);
      next.delete(symbol);
      return next;
    });
  };

  const toggleStock = (symbol: string) => {
    setSelectedStocks((prev) => {
      const next = new Set(prev);
      if (next.has(symbol)) next.delete(symbol);
      else next.add(symbol);
      return next;
    });
  };

  const selectAll = () => {
    if (selectedStocks.size === addedStocks.length && addedStocks.length > 0) {
      setSelectedStocks(new Set());
    } else {
      setSelectedStocks(new Set(addedStocks.map((s) => s.symbol)));
    }
  };

  const handleDownload = (symbol: string) => {
    setDownloading(symbol);
    setTimeout(() => {
      const csvContent = `Date,Open,High,Low,Close,Volume\n2024-01-15,2940.00,2955.50,2935.00,2948.50,12400000\n2024-01-14,2932.00,2945.00,2928.00,2940.00,11200000`;
      const blob = new Blob([csvContent], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${symbol}_${selectedTimeframe}_${formatDate(dates.from)}_${formatDate(dates.to)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      setDownloading(null);
    }, 800);
  };

  const handleBulkDownload = () => {
    selectedStocks.forEach((symbol) => handleDownload(symbol));
  };

  const daysDiff = Math.max(1, Math.ceil((dates.to.getTime() - dates.from.getTime()) / 86400000));
  const candlesPerDay: Record<Timeframe, number> = { "1min": 375, "5min": 75, "15min": 25, "30min": 13, "1hr": 6, "4hr": 2, "1day": 1 };

  return (
    <div className="min-h-screen bg-background p-3 flex flex-col gap-3">
      <AppNavbar />

      {/* Header */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <Database size={16} className="text-primary" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground tracking-tight">Historify</h1>
            <p className="text-xs text-muted-foreground">Download historical OHLCV data · 1 min to 1 day · Up to 5 years</p>
          </div>
        </div>
        {selectedStocks.size > 0 && (
          <button
            onClick={handleBulkDownload}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-bold hover:brightness-110 transition-all"
          >
            <Download size={14} />
            Download {selectedStocks.size} Stock{selectedStocks.size > 1 ? "s" : ""}
          </button>
        )}
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Timeframe */}
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="bg-card border border-border rounded-xl p-4 panel-glow">
          <div className="flex items-center gap-2 mb-3">
            <Clock size={14} className="text-primary" />
            <span className="text-xs font-semibold uppercase tracking-wide text-foreground">Timeframe / Interval</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {timeframes.map((tf) => (
              <button
                key={tf.value}
                onClick={() => setSelectedTimeframe(tf.value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                  selectedTimeframe === tf.value
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                }`}
              >
                {tf.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Date Range */}
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="bg-card border border-border rounded-xl p-4 panel-glow">
          <div className="flex items-center gap-2 mb-3">
            <Calendar size={14} className="text-primary" />
            <span className="text-xs font-semibold uppercase tracking-wide text-foreground">Date Range</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {presets.map((p) => (
              <button
                key={p.value}
                onClick={() => setSelectedPreset(p.value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                  selectedPreset === p.value
                    ? "bg-accent text-accent-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <AnimatePresence>
            {selectedPreset === "Custom" ? (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="flex items-center gap-3 mt-3 overflow-hidden"
              >
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] text-muted-foreground uppercase tracking-wide">From</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className={cn("w-[140px] justify-start text-left font-mono text-xs h-8", !customFrom && "text-muted-foreground")}>
                        <Calendar className="mr-1.5 h-3 w-3" />
                        {customFrom ? format(customFrom, "yyyy-MM-dd") : "Pick date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <CalendarComponent mode="single" selected={customFrom} onSelect={setCustomFrom} initialFocus className="p-3 pointer-events-auto" />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] text-muted-foreground uppercase tracking-wide">To</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className={cn("w-[140px] justify-start text-left font-mono text-xs h-8", !customTo && "text-muted-foreground")}>
                        <Calendar className="mr-1.5 h-3 w-3" />
                        {customTo ? format(customTo, "yyyy-MM-dd") : "Pick date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <CalendarComponent mode="single" selected={customTo} onSelect={setCustomTo} initialFocus className="p-3 pointer-events-auto" />
                    </PopoverContent>
                  </Popover>
                </div>
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-[10px] text-muted-foreground mt-3">
                <span className="font-mono text-foreground">{formatDate(dates.from)}</span>
                <span>→</span>
                <span className="font-mono text-foreground">{formatDate(dates.to)}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Add Stock Input */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-card border border-border rounded-xl p-4 panel-glow">
        <div className="flex items-center gap-2 mb-3">
          <Search size={14} className="text-primary" />
          <span className="text-xs font-semibold uppercase tracking-wide text-foreground">Add Stocks</span>
          {addedStocks.length > 0 && (
            <span className="text-[10px] text-muted-foreground ml-auto">{addedStocks.length} stock{addedStocks.length > 1 ? "s" : ""} added</span>
          )}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Enter stock symbol (e.g. RELIANCE, TCS, INFY)..."
            value={stockInput}
            onChange={(e) => setStockInput(e.target.value.toUpperCase())}
            onKeyDown={(e) => e.key === "Enter" && addStock()}
            className="flex-1 bg-secondary border border-border rounded-lg px-4 py-2 text-xs text-foreground font-mono placeholder:text-muted-foreground placeholder:font-sans focus:outline-none focus:ring-1 focus:ring-primary/50"
          />
          <button
            onClick={addStock}
            disabled={!stockInput.trim()}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-bold hover:brightness-110 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <Plus size={14} />
            Add
          </button>
        </div>
      </motion.div>

      {/* Stocks Table */}
      {addedStocks.length > 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex-1 bg-card border border-border rounded-xl panel-glow overflow-hidden"
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-border">
            <div className="flex items-center gap-2">
              <button
                onClick={selectAll}
                className={`w-4 h-4 rounded border transition-colors flex items-center justify-center ${
                  selectedStocks.size === addedStocks.length
                    ? "bg-primary border-primary"
                    : "border-border hover:border-muted-foreground"
                }`}
              >
                {selectedStocks.size === addedStocks.length && (
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M2 5L4 7L8 3" stroke="hsl(var(--primary-foreground))" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
              <span className="text-xs text-muted-foreground">Select All</span>
            </div>
            <span className="text-[10px] text-muted-foreground">{selectedStocks.size} of {addedStocks.length} selected</span>
          </div>
          <div className="overflow-auto scrollbar-thin max-h-[50vh]">
            <table className="w-full text-xs table-modern">
              <thead className="sticky top-0 z-10 bg-card">
                <tr>
                  <th className="w-10"></th>
                  <th>Symbol</th>
                  <th className="!text-center">Interval</th>
                  <th className="!text-center">Date Range</th>
                  <th className="!text-center">Est. Candles</th>
                  <th className="!text-center w-24">Action</th>
                  <th className="w-10"></th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {addedStocks.map((stock) => {
                    const isSelected = selectedStocks.has(stock.symbol);
                    const isDownloading = downloading === stock.symbol;
                    const estCandles = (daysDiff * candlesPerDay[selectedTimeframe]).toLocaleString();

                    return (
                      <motion.tr
                        key={stock.symbol}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        className={isSelected ? "!bg-primary/5" : ""}
                      >
                        <td>
                          <button
                            onClick={() => toggleStock(stock.symbol)}
                            className={`w-4 h-4 rounded border transition-colors flex items-center justify-center ${
                              isSelected ? "bg-primary border-primary" : "border-border hover:border-muted-foreground"
                            }`}
                          >
                            {isSelected && (
                              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                                <path d="M2 5L4 7L8 3" stroke="hsl(var(--primary-foreground))" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            )}
                          </button>
                        </td>
                        <td className="font-semibold text-foreground font-mono">{stock.symbol}</td>
                        <td className="!text-center">
                          <span className="px-2 py-0.5 rounded-md bg-primary/10 text-primary text-[10px] font-bold">
                            {timeframes.find((t) => t.value === selectedTimeframe)?.label}
                          </span>
                        </td>
                        <td className="!text-center font-mono text-muted-foreground text-[10px]">
                          {formatDate(dates.from)} → {formatDate(dates.to)}
                        </td>
                        <td className="!text-center font-mono text-muted-foreground">~{estCandles}</td>
                        <td className="!text-center">
                          <button
                            onClick={() => handleDownload(stock.symbol)}
                            disabled={isDownloading}
                            className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-[10px] font-bold transition-all ${
                              isDownloading
                                ? "bg-primary/20 text-primary cursor-wait"
                                : "bg-primary/10 text-primary hover:bg-primary/20 border border-primary/15"
                            }`}
                          >
                            <Download size={10} className={isDownloading ? "animate-bounce" : ""} />
                            {isDownloading ? "..." : "CSV"}
                          </button>
                        </td>
                        <td>
                          <button onClick={() => removeStock(stock.symbol)} className="text-muted-foreground hover:text-destructive transition-colors">
                            <X size={14} />
                          </button>
                        </td>
                      </motion.tr>
                    );
                  })}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex-1 bg-card border border-border rounded-xl panel-glow flex items-center justify-center"
        >
          <div className="text-center py-16">
            <Database size={32} className="text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">No stocks added yet</p>
            <p className="text-xs text-muted-foreground/60 mt-1">Type a stock symbol above and press Enter or click Add</p>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Historify;
