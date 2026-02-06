import React from 'react';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon?: React.ComponentType<{ className?: string }>;
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  change,
  changeType = 'neutral',
  icon: Icon,
  className,
}) => {
  const changeColors = {
    positive: 'text-success',
    negative: 'text-destructive',
    neutral: 'text-muted-foreground',
  };

  const ChangeIcon = {
    positive: TrendingUp,
    negative: TrendingDown,
    neutral: Minus,
  }[changeType];

  return (
    <div
      className={cn(
        'rounded-xl border border-dashboard-stat-border bg-dashboard-stat-bg p-5 shadow-card transition-shadow hover:shadow-card-hover animate-fade-in',
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <p className="text-2xl font-semibold tracking-tight">{value}</p>
        </div>
        {Icon && (
          <div className="rounded-lg bg-accent p-2.5">
            <Icon className="h-5 w-5 text-accent-foreground" />
          </div>
        )}
      </div>
      {change && (
        <div className={cn('mt-3 flex items-center gap-1 text-sm', changeColors[changeType])}>
          <ChangeIcon className="h-4 w-4" />
          <span>{change}</span>
        </div>
      )}
    </div>
  );
};
