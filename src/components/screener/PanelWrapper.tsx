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
      className={`bg-card border border-border rounded-md panel-glow flex flex-col overflow-hidden ${className}`}
    >
      <div className="flex items-center justify-between px-3 py-2 border-b border-border bg-secondary/50">
        <div className="flex items-center gap-2">
          {icon && <span className="text-primary text-sm">{icon}</span>}
          <h3 className="text-xs font-semibold font-sans uppercase tracking-wider text-foreground">{title}</h3>
        </div>
        {headerRight}
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-primary/60 animate-pulse" />
          <span className="text-[10px] text-muted-foreground">LIVE</span>
        </div>
      </div>
      <div className="flex-1 overflow-auto scrollbar-thin p-2 text-xs">
        {children}
      </div>
    </motion.div>
  );
};

export default PanelWrapper;
