import React from 'react';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';

interface ProgressItem {
  label: string;
  value: number;
  maxValue?: number;
  color?: 'primary' | 'success' | 'warning' | 'destructive';
}

interface ProgressCardProps {
  items: ProgressItem[];
  title?: string;
  className?: string;
}

const colorClasses = {
  primary: '[&>div]:bg-primary',
  success: '[&>div]:bg-success',
  warning: '[&>div]:bg-warning',
  destructive: '[&>div]:bg-destructive',
};

export const ProgressCard: React.FC<ProgressCardProps> = ({ items, title, className }) => {
  return (
    <div
      className={cn(
        'rounded-xl border border-dashboard-stat-border bg-dashboard-stat-bg shadow-card animate-fade-in',
        className
      )}
    >
      {title && (
        <div className="border-b border-border px-5 py-4">
          <h3 className="font-semibold">{title}</h3>
        </div>
      )}
      <div className="p-5 space-y-5">
        {items.map((item, index) => {
          const percentage = item.maxValue
            ? Math.round((item.value / item.maxValue) * 100)
            : item.value;
          return (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">{item.label}</span>
                <span className="text-muted-foreground">
                  {item.maxValue ? `${item.value}/${item.maxValue}` : `${item.value}%`}
                </span>
              </div>
              <Progress
                value={percentage}
                className={cn('h-2', colorClasses[item.color || 'primary'])}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
