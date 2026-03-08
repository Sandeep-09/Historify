import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Monitor,
  TrendingUp,
  Gauge,
  Flame,
  Home,
  Eye,
  Database,
} from "lucide-react";

const navItems = [
  { path: "/", label: "Home", icon: <Home size={14} /> },
  { path: "/screener", label: "Screener", icon: <Monitor size={14} /> },
  { path: "/daily-jones", label: "Daily Jones", icon: <TrendingUp size={14} /> },
  { path: "/r-factor", label: "R-Factor", icon: <Gauge size={14} /> },
  { path: "/sectorial-flow", label: "Sectorial Flow", icon: <Flame size={14} /> },
  { path: "/historify", label: "Historify", icon: <Database size={14} /> },
];

const AppNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <motion.nav
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between px-5 py-3 glass border border-border/50 rounded-xl"
    >
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Eye size={13} className="text-primary-foreground" />
          </div>
          <span className="font-bold text-sm text-foreground tracking-tight">NEXUS</span>
        </button>

        <div className="w-px h-5 bg-border" />

        <div className="flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                  isActive
                    ? "text-primary-foreground bg-primary/90"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          <span className="text-[10px] text-muted-foreground font-medium tracking-wide">LIVE</span>
        </div>
      </div>
    </motion.nav>
  );
};

export default AppNavbar;
