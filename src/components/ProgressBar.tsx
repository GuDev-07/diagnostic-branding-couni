import { motion } from "framer-motion";
import { cn } from "../utils/cn";

interface ProgressBarProps {
  current: number;
  total: number;
  className?: string;
}

export function ProgressBar({ current, total, className }: ProgressBarProps) {
  const percentage = Math.min(100, Math.max(0, (current / total) * 100));

  return (
    <div className={cn("w-full mb-8", className)}>
      <div className="flex justify-between items-end mb-2">
        <span className="text-sm font-semibold tracking-widest uppercase text-forest-light/70 uppercase">
          Progresso
        </span>
        <span className="text-sm font-mono text-black/60">
          {Math.round(current)} / {total}
        </span>
      </div>
      <div className="h-2 w-full bg-black/5 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-forest rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
