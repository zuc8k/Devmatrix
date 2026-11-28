import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import { Card } from '../ui/Card';

interface StatCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  trend?: {
    value: string;
    isPositive: boolean;
  };
}

export const StatCard = ({ title, value, icon: Icon, trend }: StatCardProps) => {
  return (
    <Card className="flex items-center justify-between">
      <div>
        <p className="text-matrix-muted text-sm font-medium mb-1">{title}</p>
        <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">{value}</h3>
        {trend && (
          <div className={`flex items-center gap-1 mt-2 text-xs font-medium ${trend.isPositive ? 'text-green-400' : 'text-red-400'}`}>
            {trend.isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            <span>{trend.value}</span>
            <span className="text-matrix-muted ml-1 font-normal">vs last month</span>
          </div>
        )}
      </div>
      <div className="p-3 bg-matrix-border/50 rounded-xl text-matrix-primary">
        <Icon size={24} />
      </div>
    </Card>
  );
};