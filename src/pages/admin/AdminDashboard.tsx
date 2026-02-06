import React from 'react';
import { StatCard } from '@/components/dashboard/StatCard';
import { InvoiceTable } from '@/components/dashboard/InvoiceTable';
import { ProgressCard } from '@/components/dashboard/ProgressCard';
import { mockAdminInvoices, mockAdminStats } from '@/services/mockData';
import { DollarSign, FileText, Users, Briefcase, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const revenueData = [
  { month: 'Sep', revenue: 85000 },
  { month: 'Oct', revenue: 92000 },
  { month: 'Nov', revenue: 105000 },
  { month: 'Dec', revenue: 118000 },
  { month: 'Jan', revenue: 135000 },
  { month: 'Feb', revenue: 156750 },
];

const AdminDashboard: React.FC = () => {
  const pendingInvoices = mockAdminInvoices.filter((i) => i.status === 'pending');
  const overdueInvoices = mockAdminInvoices.filter((i) => i.status === 'overdue');

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">Platform overview and management.</p>
        </div>
        {overdueInvoices.length > 0 && (
          <div className="flex items-center gap-2 rounded-lg bg-destructive/10 px-4 py-2 text-destructive">
            <AlertTriangle className="h-5 w-5" />
            <span className="font-medium">{overdueInvoices.length} overdue invoice(s)</span>
          </div>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard
          label="Total Revenue"
          value={`$${(mockAdminStats.totalRevenue / 1000).toFixed(1)}k`}
          change="+12.5% vs last month"
          changeType="positive"
          icon={DollarSign}
        />
        <StatCard
          label="Pending Invoices"
          value={mockAdminStats.pendingInvoices}
          change={`$${(pendingInvoices.reduce((s, i) => s + i.amount, 0) / 1000).toFixed(1)}k value`}
          changeType="neutral"
          icon={FileText}
        />
        <StatCard
          label="Active Clients"
          value={mockAdminStats.activeClients}
          change="+2 this quarter"
          changeType="positive"
          icon={Users}
        />
        <StatCard
          label="Active Talents"
          value={mockAdminStats.activeTalents}
          change="+5 this quarter"
          changeType="positive"
          icon={Briefcase}
        />
        <StatCard
          label="Overdue Amount"
          value={`$${(mockAdminStats.overdueAmount / 1000).toFixed(1)}k`}
          change={`${overdueInvoices.length} invoice(s)`}
          changeType="negative"
          icon={AlertTriangle}
        />
      </div>

      {/* Revenue Chart and Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Revenue Chart - 2 columns */}
        <div className="lg:col-span-2 rounded-xl border border-dashboard-stat-border bg-dashboard-stat-bg shadow-card animate-fade-in p-5">
          <h3 className="font-semibold mb-4">Revenue Trend</h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(217, 91%, 50%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(217, 91%, 50%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 32%, 91%)" />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 12, fill: 'hsl(215, 16%, 47%)' }}
                  axisLine={{ stroke: 'hsl(214, 32%, 91%)' }}
                />
                <YAxis
                  tick={{ fontSize: 12, fill: 'hsl(215, 16%, 47%)' }}
                  axisLine={{ stroke: 'hsl(214, 32%, 91%)' }}
                  tickFormatter={(value) => `$${value / 1000}k`}
                />
                <Tooltip
                  formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']}
                  contentStyle={{
                    backgroundColor: 'hsl(0, 0%, 100%)',
                    border: '1px solid hsl(214, 32%, 91%)',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.07)',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="hsl(217, 91%, 50%)"
                  strokeWidth={2}
                  fill="url(#revenueGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Stats */}
        <div>
          <ProgressCard
            title="Platform Health"
            items={[
              { label: 'Invoice Collection', value: 78, color: 'primary' },
              { label: 'Client Satisfaction', value: 92, color: 'success' },
              { label: 'Talent Utilization', value: 85, color: 'primary' },
              { label: 'Overdue Rate', value: 8, color: 'destructive' },
            ]}
          />
        </div>
      </div>

      {/* Invoice Table */}
      <InvoiceTable invoices={mockAdminInvoices} title="Recent Invoices" />
    </div>
  );
};

export default AdminDashboard;
