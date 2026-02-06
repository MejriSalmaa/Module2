import React from 'react';
import { StatCard } from '@/components/dashboard/StatCard';
import { TaskList } from '@/components/dashboard/TaskList';
import { MeetingCard } from '@/components/dashboard/MeetingCard';
import { ProgressCard } from '@/components/dashboard/ProgressCard';
import { InvoiceTable } from '@/components/dashboard/InvoiceTable';
import { mockTalentTasks, mockTalentInvoices, mockTalentMeetings } from '@/services/mockData';
import { Briefcase, Clock, FileText, CheckCircle2 } from 'lucide-react';

const TalentDashboard: React.FC = () => {
  const currentTasks = mockTalentTasks.filter((t) => t.status !== 'done').slice(0, 4);
  const recentInvoices = mockTalentInvoices.slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold">Welcome back, Alex</h1>
        <p className="text-muted-foreground">Here's what's happening with your projects today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Active Projects"
          value={3}
          change="+1 this month"
          changeType="positive"
          icon={Briefcase}
        />
        <StatCard
          label="Hours This Week"
          value="32.5h"
          change="+5.2h vs last week"
          changeType="positive"
          icon={Clock}
        />
        <StatCard
          label="Pending Invoices"
          value="$6,000"
          change="2 invoices"
          changeType="neutral"
          icon={FileText}
        />
        <StatCard
          label="Tasks Completed"
          value={12}
          change="+4 this week"
          changeType="positive"
          icon={CheckCircle2}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Tasks - 2 columns */}
        <div className="lg:col-span-2">
          <TaskList tasks={currentTasks} title="Current Tasks" />
        </div>

        {/* Meetings - 1 column */}
        <div>
          <MeetingCard meetings={mockTalentMeetings} title="Upcoming Meetings" />
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Progress */}
        <div>
          <ProgressCard
            title="Weekly Goals"
            items={[
              { label: 'Hours Logged', value: 32.5, maxValue: 40, color: 'primary' },
              { label: 'Tasks Completed', value: 12, maxValue: 15, color: 'success' },
              { label: 'Reviews Pending', value: 2, maxValue: 5, color: 'warning' },
            ]}
          />
        </div>

        {/* Invoices - 2 columns */}
        <div className="lg:col-span-2">
          <InvoiceTable invoices={recentInvoices} title="Recent Invoices" />
        </div>
      </div>
    </div>
  );
};

export default TalentDashboard;
