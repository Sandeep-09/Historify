import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  BarChart3,
  Activity,
  Zap,
  Layers,
  ArrowUpDown,
  ClipboardCheck,
  TrendingUp,
  ChevronRight,
  Shield,
  Clock,
  Eye,
} from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import AppNavbar from "@/components/AppNavbar";

const features = [
  {
    icon: <TrendingUp size={24} />,
    title: "Sector Rotation",
    desc: "Track institutional money flow across sectors in real-time. Identify where the smart money is rotating before the crowd.",
  },
  {
    icon: <BarChart3 size={24} />,
    title: "Market Profile",
    desc: "POC, Value Area, IB Range, and profile shapes — all computed live. Know the auction dynamics at a glance.",
  },
  {
    icon: <Activity size={24} />,
    title: "Volume Profile",
    desc: "VWAP, relative volume, HVN/LVN nodes, and delta analysis. Understand where volume is building and fading.",
  },
  {
    icon: <Zap size={24} />,
    title: "Block Trades",
    desc: "Institutional block and bulk deal detection. See the big orders the moment they hit the tape.",
  },
  {
    icon: <Layers size={24} />,
    title: "Options Flow",
    desc: "Real-time OI buildup, IV changes, PCR tracking, and unusual activity alerts across strikes.",
  },
  {
    icon: <ArrowUpDown size={24} />,
    title: "Top Movers",
    desc: "Instant top gainers and losers with volume confirmation. Filter noise, see conviction.",
  },
  {
    icon: <ClipboardCheck size={24} />,
    title: "Trading Deck",
    desc: "Pre-market checklist, key level tracking, and institutional flow summary — your mission control.",
  },
];

const stats = [
  { value: "< 50ms", label: "Data Latency" },
  { value: "500+", label: "Instruments Tracked" },
  { value: "7", label: "Intelligence Panels" },
  { value: "24/5", label: "Market Coverage" },
];

const Index = () => {
  const navigate = useNavigate();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Navbar */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 bg-background/60 backdrop-blur-xl border-b border-border/30"
      >
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Eye size={16} className="text-primary-foreground" />
          </div>
          <span className="font-sans text-lg font-bold text-foreground tracking-tight">NEXUS</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-primary/15 text-primary font-bold ml-1">PRO</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#features" className="hover:text-foreground transition-colors">Features</a>
          <button onClick={() => navigate("/screener")} className="hover:text-foreground transition-colors">Screener</button>
          <button onClick={() => navigate("/daily-jones")} className="hover:text-foreground transition-colors">Daily Jones</button>
          <button onClick={() => navigate("/r-factor")} className="hover:text-foreground transition-colors">R-Factor</button>
          <button onClick={() => navigate("/sectorial-flow")} className="hover:text-foreground transition-colors">Sectorial Flow</button>
        </div>
        <button
          onClick={() => navigate("/screener")}
          className="px-5 py-2 text-sm font-semibold rounded-md bg-primary text-primary-foreground hover:brightness-110 transition-all"
        >
          Launch Terminal
        </button>
      </motion.nav>

      {/* Hero */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="absolute inset-0"
        >
          <img src={heroBg} alt="" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
        </motion.div>

        {/* Animated grid lines */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />

        <div className="relative z-10 text-center max-w-5xl mx-auto px-6 pt-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 mb-8">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs text-primary font-medium tracking-wide">INSTITUTIONAL GRADE ANALYTICS</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="font-sans text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.9] mb-6"
          >
            <span className="text-foreground">See What </span>
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Institutions
            </span>
            <br />
            <span className="text-foreground">See.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            The intraday screener built for professionals who move markets.
            Sector rotation, market profile, block trades, options flow —
            <span className="text-foreground font-medium"> all in one terminal.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              onClick={() => navigate("/screener")}
              className="group px-8 py-4 text-base font-bold rounded-lg bg-gradient-to-r from-primary to-accent text-primary-foreground hover:shadow-[0_0_40px_hsl(var(--primary)/0.3)] transition-all duration-300"
            >
              <span className="flex items-center gap-2">
                Launch Screener
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            <button className="px-8 py-4 text-base font-medium rounded-lg border border-border text-foreground hover:bg-card transition-colors">
              Watch Demo
            </button>
          </motion.div>

          {/* Floating screener preview */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-16 relative"
          >
            <div className="rounded-xl border border-border/40 bg-card/50 backdrop-blur-sm p-1 shadow-[0_0_80px_hsl(var(--primary)/0.08)]">
              <div className="rounded-lg bg-card border border-border/30 p-4">
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "NIFTY BANK", val: "+1.24%", color: "text-success" },
                    { label: "NIFTY METAL", val: "+2.14%", color: "text-success" },
                    { label: "NIFTY IT", val: "-0.67%", color: "text-destructive" },
                  ].map((item) => (
                    <div key={item.label} className="bg-secondary/30 rounded-md p-3 text-left">
                      <div className="text-[10px] text-muted-foreground mb-1">{item.label}</div>
                      <div className={`text-lg font-bold font-mono ${item.color}`}>{item.val}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-3 grid grid-cols-7 gap-1">
                  {Array.from({ length: 35 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-6 rounded-sm"
                      style={{
                        background: `hsl(var(--primary) / ${Math.random() * 0.3 + 0.05})`,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-16 bg-primary/5 blur-3xl rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section id="stats" className="py-24 border-y border-border/20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-black font-sans bg-gradient-to-b from-foreground to-muted-foreground bg-clip-text text-transparent">
                  {s.value}
                </div>
                <div className="text-sm text-muted-foreground mt-2">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-sans text-4xl md:text-5xl font-black text-foreground mb-4">
              7 Panels. <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Zero Blind Spots.</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Every dimension of intraday intelligence, unified in a single terminal designed for institutional decision-making.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group p-6 rounded-xl border border-border/30 bg-card/40 hover:bg-card/80 hover:border-primary/20 transition-all duration-300 hover:shadow-[0_0_30px_hsl(var(--primary)/0.05)]"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:bg-primary/20 transition-colors">
                  {f.icon}
                </div>
                <h3 className="font-sans text-lg font-bold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="py-16 border-y border-border/20">
        <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 text-muted-foreground">
          <div className="flex items-center gap-2">
            <Shield size={18} className="text-primary" />
            <span className="text-sm">Bank-grade encryption</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={18} className="text-primary" />
            <span className="text-sm">Sub-50ms latency</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap size={18} className="text-primary" />
            <span className="text-sm">Zero downtime architecture</span>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="font-sans text-4xl md:text-6xl font-black text-foreground mb-6">
              Ready to Trade Like an
              <br />
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Institution?
              </span>
            </h2>
            <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
              Join the professionals who refuse to trade blind. Get full access to the most powerful intraday screener ever built.
            </p>
            <button
              onClick={() => navigate("/screener")}
              className="group px-10 py-5 text-lg font-bold rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground hover:shadow-[0_0_60px_hsl(var(--primary)/0.4)] transition-all duration-500"
            >
              <span className="flex items-center gap-2">
                Enter the Terminal
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/20 py-8 px-8 flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <Eye size={14} className="text-primary" />
          <span className="font-sans font-bold text-foreground">NEXUS</span>
        </div>
        <span>© 2026 Nexus Terminal. For institutional use only.</span>
      </footer>
    </div>
  );
};

export default Index;
