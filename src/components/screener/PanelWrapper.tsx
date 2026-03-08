import { motion } from "framer-motion";
import { ReactNode } from "react";

interface PanelWrapperProps {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
  headerRight?: ReactNode;
}

const PanelWrapper = ({ title, icon, children, className = "", headerRight }: PanelWrapperProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`bg-card border border-border rounded-xl panel-glow flex flex-col overflow-hidden ${className}`}
    >
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-border">
        <div className="flex items-center gap-2">
          {icon && <span className="text-primary">{icon}</span>}
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-foreground">{title}</h3>
        </div>
        {headerRight}
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          <span className="text-[9px] text-muted-foreground font-medium tracking-wide">LIVE</span>
        </div>
      </div>
      <div className="flex-1 overflow-auto scrollbar-thin p-3 text-xs">
        {children}
      </div>
    </motion.div>
  );
};

export default PanelWrapper;
