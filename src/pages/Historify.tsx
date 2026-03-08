import { motion } from "framer-motion";
import { useState } from "react";
import { Download, Calendar, Clock, Database } from "lucide-react";
import AppNavbar from "@/components/AppNavbar";

type Timeframe = "1min" | "5min" | "15min" | "30min" | "1hr" | "4hr" | "1day";
type Preset = "1D" | "5D" | "1M" | "3M" | "6M" | "1Y" | "3Y" | "5Y" | "Custom";

interface StockRow {
  symbol: string;
  name: string;
  sector: string;
}

const stockList: StockRow[] = [
  { symbol: "RELIANCE", name: "Reliance Industries", sector: "Energy" },
  { symbol: "TCS", name: "Tata Consultancy", sector: "IT" },
  { symbol: "HDFCBANK", name: "HDFC Bank", sector: "Banking" },
  { symbol: "INFY", name: "Infosys", sector: "IT" },
  { symbol: "ICICIBANK", name: "ICICI Bank", sector: "Banking" },
  { symbol: "SBIN", name: "State Bank of India", sector: "Banking" },
  { symbol: "TATAMOTORS", name: "Tata Motors", sector: "Auto" },
  { symbol: "ADANIENT", name: "Adani Enterprises", sector: "Infrastructure" },
  { symbol: "BAJFINANCE", name: "Bajaj Finance", sector: "Finance" },
  { symbol: "WIPRO", name: "Wipro", sector: "IT" },
  { symbol: "KOTAKBANK", name: "Kotak Mahindra Bank", sector: "Banking" },
  { symbol: "HINDALCO", name: "Hindalco Industries", sector: "Metal" },
  { symbol: "TATASTEEL", name: "Tata Steel", sector: "Metal" },
  { symbol: "JSWSTEEL", name: "JSW Steel", sector: "Metal" },
  { symbol: "TECHM", name: "Tech Mahindra", sector: "IT" },
  { symbol: "DRREDDY", name: "Dr. Reddy's Labs", sector: "Pharma" },
  { symbol: "COALINDIA", name: "Coal India", sector: "Energy" },
  { symbol: "MARUTI", name: "Maruti Suzuki", sector: "Auto" },
  { symbol: "APOLLOHOSP", name: "Apollo Hospitals", sector: "Healthcare" },
  { symbol: "CIPLA", name: "Cipla", sector: "Pharma" },
  { symbol: "SUNPHARMA", name: "Sun Pharmaceutical", sector: "Pharma" },
  { symbol: "BHARTIARTL", name: "Bharti Airtel", sector: "Telecom" },
  { symbol: "LT", name: "Larsen & Toubro", sector: "Infrastructure" },
  { symbol: "AXISBANK", name: "Axis Bank", sector: "Banking" },
  { symbol: "ITC", name: "ITC Limited", sector: "FMCG" },
];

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
  { value: "1D", label: "1 Day" },
  { value: "5D", label: "5 Days" },
  { value: "1M", label: "1 Month" },
  { value: "3M", label: "3 Months" },
  { value: "6M", label: "6 Months" },
  { value: "1Y", label: "1 Year" },
  { value: "3Y", label: "3 Years" },
  { value: "5Y", label: "5 Years" },
  { value: "Custom", label: "Custom" },
];

const formatDate = (date: Date) => date.toISOString().split("T")[0];

const getPresetDates = (preset: Preset): { from: string; to: string } => {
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
  return { from: formatDate(from), to: formatDate(to) };
};

const Historify = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState<Timeframe>("1day");
  const [selectedPreset, setSelectedPreset] = useState<Preset>("1M");
  const [customFrom, setCustomFrom] = useState(formatDate(new Date(Date.now() - 30 * 86400000)));
  const [customTo, setCustomTo] = useState(formatDate(new Date()));
  const [selectedStocks, setSelectedStocks] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState("");
  const [downloading, setDownloading] = useState<string | null>(null);

  const dates = selectedPreset === "Custom"
    ? { from: customFrom, to: customTo }
    : getPresetDates(selectedPreset);

  const toggleStock = (symbol: string) => {
    setSelectedStocks((prev) => {
      const next = new Set(prev);
      if (next.has(symbol)) next.delete(symbol);
      else next.add(symbol);
      return next;
    });
  };

  const selectAll = () => {
    if (selectedStocks.size === filteredStocks.length) {
      setSelectedStocks(new Set());
    } else {
      setSelectedStocks(new Set(filteredStocks.map((s) => s.symbol)));
    }
  };

  const handleDownload = (symbol: string) => {
    setDownloading(symbol);
    // Simulate download
    setTimeout(() => {
      const csvContent = `Date,Open,High,Low,Close,Volume\n2024-01-15,2940.00,2955.50,2935.00,2948.50,12400000\n2024-01-14,2932.00,2945.00,2928.00,2940.00,11200000\n2024-01-13,2950.00,2958.00,2930.00,2932.00,13500000`;
      const blob = new Blob([csvContent], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${symbol}_${selectedTimeframe}_${dates.from}_${dates.to}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      setDownloading(null);
    }, 800);
  };

  const handleBulkDownload = () => {
    selectedStocks.forEach((symbol) => {
      handleDownload(symbol);
    });
  };

  const filteredStocks = stockList.filter(
    (s) =>
      s.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.sector.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background p-3 flex flex-col gap-3">
      <AppNavbar />

      {/* Page Header */}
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
        {/* Timeframe Selection */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-border rounded-xl p-4 panel-glow"
        >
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

        {/* Date Range Selection */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-card border border-border rounded-xl p-4 panel-glow"
        >
          <div className="flex items-center gap-2 mb-3">
            <Calendar size={14} className="text-primary" />
            <span className="text-xs font-semibold uppercase tracking-wide text-foreground">Date Range</span>
          </div>
          <div className="flex flex-wrap gap-1.5 mb-3">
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

          {selectedPreset === "Custom" ? (
            <div className="flex items-center gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] text-muted-foreground uppercase tracking-wide">From</label>
                <input
                  type="date"
                  value={customFrom}
                  onChange={(e) => setCustomFrom(e.target.value)}
                  className="bg-secondary border border-border rounded-lg px-3 py-1.5 text-xs text-foreground font-mono focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] text-muted-foreground uppercase tracking-wide">To</label>
                <input
                  type="date"
                  value={customTo}
                  onChange={(e) => setCustomTo(e.target.value)}
                  className="bg-secondary border border-border rounded-lg px-3 py-1.5 text-xs text-foreground font-mono focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
              <span className="font-mono text-foreground">{dates.from}</span>
              <span>→</span>
              <span className="font-mono text-foreground">{dates.to}</span>
            </div>
          )}
        </motion.div>
      </div>

      {/* Search */}
      <div className="px-1">
        <input
          type="text"
          placeholder="Search stocks by name, symbol or sector..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-card border border-border rounded-xl px-4 py-2.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50 panel-glow"
        />
      </div>

      {/* Stocks Table */}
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
                <th className="w-10">
                  <button
                    onClick={selectAll}
                    className={`w-4 h-4 rounded border transition-colors flex items-center justify-center ${
                      selectedStocks.size === filteredStocks.length && filteredStocks.length > 0
                        ? "bg-primary border-primary"
                        : "border-border hover:border-muted-foreground"
                    }`}
                  >
                    {selectedStocks.size === filteredStocks.length && filteredStocks.length > 0 && (
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M2 5L4 7L8 3" stroke="hsl(var(--primary-foreground))" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </button>
                </th>
                <th>Symbol</th>
                <th>Company Name</th>
                <th>Sector</th>
                <th className="!text-center">Interval</th>
                <th className="!text-center">Date Range</th>
                <th className="!text-center">Est. Candles</th>
                <th className="!text-center w-24">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredStocks.map((stock) => {
                const isSelected = selectedStocks.has(stock.symbol);
                const isDownloading = downloading === stock.symbol;

                // Estimate candle count
                const daysDiff = Math.max(1, Math.ceil((new Date(dates.to).getTime() - new Date(dates.from).getTime()) / 86400000));
                const candlesPerDay: Record<Timeframe, number> = { "1min": 375, "5min": 75, "15min": 25, "30min": 13, "1hr": 6, "4hr": 2, "1day": 1 };
                const estCandles = (daysDiff * candlesPerDay[selectedTimeframe]).toLocaleString();

                return (
                  <tr
                    key={stock.symbol}
                    className={isSelected ? "!bg-primary/5" : ""}
                  >
                    <td>
                      <button
                        onClick={() => toggleStock(stock.symbol)}
                        className={`w-4 h-4 rounded border transition-colors flex items-center justify-center ${
                          isSelected
                            ? "bg-primary border-primary"
                            : "border-border hover:border-muted-foreground"
                        }`}
                      >
                        {isSelected && (
                          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                            <path d="M2 5L4 7L8 3" stroke="hsl(var(--primary-foreground))" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </button>
                    </td>
                    <td className="font-semibold text-foreground">{stock.symbol}</td>
                    <td className="text-secondary-foreground">{stock.name}</td>
                    <td>
                      <span className="px-2 py-0.5 rounded-md bg-secondary text-secondary-foreground text-[10px]">
                        {stock.sector}
                      </span>
                    </td>
                    <td className="!text-center">
                      <span className="px-2 py-0.5 rounded-md bg-primary/10 text-primary text-[10px] font-bold">
                        {timeframes.find((t) => t.value === selectedTimeframe)?.label}
                      </span>
                    </td>
                    <td className="!text-center font-mono text-muted-foreground text-[10px]">
                      {dates.from} → {dates.to}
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
                        {isDownloading ? "Downloading..." : "CSV"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default Historify;
