import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: string;
  variant?: 'primary' | 'accent' | 'success' | 'warning' | 'info';
}

const variantStyles = {
  primary: 'stat-gradient',
  accent: 'accent-gradient',
  success: 'bg-success',
  warning: 'bg-warning',
  info: 'bg-info',
};

export function StatsCard({ title, value, icon, trend, variant = 'primary' }: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="rounded-xl border bg-card p-5 shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {title}
          </p>
          <p className="mt-2 text-3xl font-bold text-card-foreground">{value}</p>
          {trend && (
            <p className="mt-1 text-xs text-accent font-medium">{trend}</p>
          )}
        </div>
        <div className={`rounded-lg p-2.5 ${variantStyles[variant]} text-primary-foreground`}>
          {icon}
        </div>
      </div>
    </motion.div>
  );
}
