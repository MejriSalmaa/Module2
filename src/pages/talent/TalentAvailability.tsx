import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Calendar as CalendarIcon, Plus, Plane, Thermometer, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TimeOffRequest {
  id: string;
  type: 'vacation' | 'sick' | 'reduced';
  startDate: string;
  endDate: string;
  status: 'pending' | 'approved' | 'rejected';
  reason: string;
  notifiedClients: string[];
}

const mockTimeOffRequests: TimeOffRequest[] = [
  {
    id: '1',
    type: 'vacation',
    startDate: '2024-03-15',
    endDate: '2024-03-22',
    status: 'approved',
    reason: 'Family vacation',
    notifiedClients: ['TechCorp Inc.', 'StartUp Labs'],
  },
  {
    id: '2',
    type: 'sick',
    startDate: '2024-02-10',
    endDate: '2024-02-12',
    status: 'approved',
    reason: 'Medical appointment',
    notifiedClients: ['TechCorp Inc.'],
  },
  {
    id: '3',
    type: 'reduced',
    startDate: '2024-04-01',
    endDate: '2024-04-05',
    status: 'pending',
    reason: 'Reduced capacity - personal commitments',
    notifiedClients: ['StartUp Labs', 'Global Solutions'],
  },
];

const TalentAvailability: React.FC = () => {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [timeOffType, setTimeOffType] = useState('vacation');
  const [startDate, setStartDate] = useState<Date | undefined>();
  const [endDate, setEndDate] = useState<Date | undefined>();

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'vacation':
        return <Plane className="h-4 w-4" />;
      case 'sick':
        return <Thermometer className="h-4 w-4" />;
      case 'reduced':
        return <Clock className="h-4 w-4" />;
      default:
        return <CalendarIcon className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'vacation':
        return 'bg-blue-500/10 text-blue-700 border-blue-200';
      case 'sick':
        return 'bg-orange-500/10 text-orange-700 border-orange-200';
      case 'reduced':
        return 'bg-purple-500/10 text-purple-700 border-purple-200';
      default:
        return 'bg-gray-500/10 text-gray-700 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-success/10 text-success border-success/20';
      case 'pending':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'rejected':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      default:
        return 'bg-muted text-muted-foreground border-muted';
    }
  };

  const upcomingTimeOff = mockTimeOffRequests.filter(
    (req) => new Date(req.startDate) > new Date() || req.status === 'pending'
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Availability & Time-Off</h1>
          <p className="text-muted-foreground">Manage your availability and time-off requests</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Request Time Off
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Request Time Off</DialogTitle>
              <DialogDescription>
                Submit a time-off request. Notifications will be sent to your assigned clients and admin.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="type">Type</Label>
                <Select value={timeOffType} onValueChange={setTimeOffType}>
                  <SelectTrigger id="type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="vacation">Vacation Days</SelectItem>
                    <SelectItem value="sick">Sick Leave</SelectItem>
                    <SelectItem value="reduced">Reduced Availability</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Start Date</Label>
                  <Calendar
                    mode="single"
                    selected={startDate}
                    onSelect={setStartDate}
                    className="rounded-md border"
                  />
                </div>
                <div className="space-y-2">
                  <Label>End Date</Label>
                  <Calendar
                    mode="single"
                    selected={endDate}
                    onSelect={setEndDate}
                    className="rounded-md border"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="reason">Reason / Notes</Label>
                <Textarea
                  id="reason"
                  placeholder="Provide any additional details..."
                  className="min-h-[100px]"
                />
              </div>
              <div className="rounded-lg bg-muted p-3">
                <p className="text-sm text-muted-foreground">
                  <strong>Auto-notification:</strong> Your assigned clients (TechCorp Inc., StartUp
                  Labs, Global Solutions) and platform administrators will be automatically notified.
                </p>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setIsDialogOpen(false)}>Submit Request</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Calendar View */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Calendar View</CardTitle>
            <CardDescription>View your availability and scheduled time-off</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md border"
            />
          </CardContent>
        </Card>

        {/* Stats & Overview */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Available Days</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">15</div>
              <p className="text-xs text-muted-foreground">Vacation days remaining</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">This Month</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Vacation</span>
                <span className="font-semibold">0 days</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Sick Leave</span>
                <span className="font-semibold">2 days</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Reduced</span>
                <span className="font-semibold">0 days</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Time-Off Requests */}
      <Card>
        <CardHeader>
          <CardTitle>Time-Off Requests</CardTitle>
          <CardDescription>View and manage your time-off request history</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {upcomingTimeOff.map((request) => (
              <div
                key={request.id}
                className="flex items-start justify-between rounded-lg border p-4"
              >
                <div className="flex gap-4">
                  <div
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-lg',
                      getTypeColor(request.type)
                    )}
                  >
                    {getTypeIcon(request.type)}
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold capitalize">{request.type} Request</h4>
                      <Badge className={cn('text-xs', getStatusColor(request.status))}>
                        {request.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {new Date(request.startDate).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                      })}{' '}
                      -{' '}
                      {new Date(request.endDate).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </p>
                    <p className="text-sm">{request.reason}</p>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {request.notifiedClients.map((client) => (
                        <Badge key={client} variant="outline" className="text-xs">
                          Notified: {client}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                {request.status === 'pending' && (
                  <Button variant="ghost" size="sm">
                    Cancel
                  </Button>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Legend */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Legend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded bg-blue-500"></div>
              <span className="text-sm">Vacation Days</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded bg-orange-500"></div>
              <span className="text-sm">Sick Leave</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded bg-purple-500"></div>
              <span className="text-sm">Reduced Availability</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TalentAvailability;
