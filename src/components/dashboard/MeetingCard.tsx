import React from 'react';
import { Meeting } from '@/types';
import { cn } from '@/lib/utils';
import { Calendar, Clock, Users } from 'lucide-react';

interface MeetingCardProps {
  meetings: Meeting[];
  title?: string;
  className?: string;
}

const typeColors = {
  kickoff: 'border-l-success',
  review: 'border-l-warning',
  standup: 'border-l-info',
  other: 'border-l-muted-foreground',
};

export const MeetingCard: React.FC<MeetingCardProps> = ({ meetings, title, className }) => {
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
      <div className="p-5 space-y-4">
        {meetings.length === 0 ? (
          <div className="py-8 text-center text-muted-foreground">
            No upcoming meetings
          </div>
        ) : (
          meetings.map((meeting) => (
            <div
              key={meeting.id}
              className={cn(
                'rounded-lg border border-border bg-background p-4 border-l-4',
                typeColors[meeting.type]
              )}
            >
              <h4 className="font-medium">{meeting.title}</h4>
              <div className="mt-2 flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  {meeting.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  {meeting.time}
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="h-4 w-4" />
                  {meeting.participants.length} participants
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
