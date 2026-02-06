import React from 'react';
import { StatCard } from '@/components/dashboard/StatCard';
import { TaskList } from '@/components/dashboard/TaskList';
import { MeetingCard } from '@/components/dashboard/MeetingCard';
import { ProgressCard } from '@/components/dashboard/ProgressCard';
import { mockClientProjects, mockClientTalents, mockTalentTasks, mockTalentMeetings } from '@/services/mockData';
import { Users, Briefcase, DollarSign, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

const availabilityColors = {
  available: 'bg-success/10 text-success border-success/20',
  partial: 'bg-warning/10 text-warning border-warning/20',
  unavailable: 'bg-destructive/10 text-destructive border-destructive/20',
};

const statusColors = {
  active: 'bg-success/10 text-success border-success/20',
  completed: 'bg-muted text-muted-foreground border-muted',
  on_hold: 'bg-warning/10 text-warning border-warning/20',
};

const ClientDashboard: React.FC = () => {
  const totalBudget = mockClientProjects.reduce((sum, p) => sum + (p.budget || 0), 0);
  const totalSpent = mockClientProjects.reduce((sum, p) => sum + (p.spent || 0), 0);
  const currentTasks = mockTalentTasks.filter((t) => t.status !== 'done').slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold">Welcome back, Sarah</h1>
        <p className="text-muted-foreground">Here's your project and talent overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Active Talents"
          value={mockClientTalents.length}
          change="2 new this month"
          changeType="positive"
          icon={Users}
        />
        <StatCard
          label="Active Projects"
          value={mockClientProjects.filter((p) => p.status === 'active').length}
          change="On track"
          changeType="positive"
          icon={Briefcase}
        />
        <StatCard
          label="Budget Used"
          value={`$${(totalSpent / 1000).toFixed(1)}k`}
          change={`of $${(totalBudget / 1000).toFixed(0)}k`}
          changeType="neutral"
          icon={DollarSign}
        />
        <StatCard
          label="Avg. Progress"
          value="42%"
          change="+8% this week"
          changeType="positive"
          icon={TrendingUp}
        />
      </div>

      {/* Projects and Talents */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Projects */}
        <div className="rounded-xl border border-dashboard-stat-border bg-dashboard-stat-bg shadow-card animate-fade-in">
          <div className="border-b border-border px-5 py-4">
            <h3 className="font-semibold">Active Projects</h3>
          </div>
          <div className="divide-y divide-border">
            {mockClientProjects.map((project) => (
              <div key={project.id} className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">{project.name}</h4>
                  <Badge
                    variant="outline"
                    className={cn('capitalize', statusColors[project.status])}
                  >
                    {project.status.replace('_', ' ')}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium">{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} className="h-2" />
                </div>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>Budget: ${(project.budget! / 1000).toFixed(0)}k</span>
                  <span>Spent: ${(project.spent! / 1000).toFixed(1)}k</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Talents */}
        <div className="rounded-xl border border-dashboard-stat-border bg-dashboard-stat-bg shadow-card animate-fade-in">
          <div className="border-b border-border px-5 py-4">
            <h3 className="font-semibold">Your Talents</h3>
          </div>
          <div className="divide-y divide-border">
            {mockClientTalents.map((talent) => (
              <div
                key={talent.id}
                className="flex items-center justify-between p-5 hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-medium">
                    {talent.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-medium">{talent.name}</p>
                    <p className="text-sm text-muted-foreground">{talent.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge
                    variant="outline"
                    className={cn('capitalize mb-1', availabilityColors[talent.availability as keyof typeof availabilityColors])}
                  >
                    {talent.availability}
                  </Badge>
                  <p className="text-sm text-muted-foreground">{talent.hours}h this week</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Tasks - 2 columns */}
        <div className="lg:col-span-2">
          <TaskList tasks={currentTasks} title="Recent Task Activity" />
        </div>

        {/* Meetings */}
        <div>
          <MeetingCard meetings={mockTalentMeetings} title="Upcoming Meetings" />
        </div>
      </div>
    </div>
  );
};

export default ClientDashboard;
