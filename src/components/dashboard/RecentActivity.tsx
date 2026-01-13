// src/components/dashboard/RecentActivity.tsx
import { Clock, UserPlus, FileCheck, AlertCircle } from 'lucide-react';

const activities = [
  {
    id: 1,
    type: 'employee',
    message: 'Ahmed Hassan joined Customer Support US',
    time: '2 hours ago',
    icon: UserPlus,
  },
  {
    id: 2,
    type: 'leave',
    message: 'Leave request approved for Sara Khan',
    time: '3 hours ago',
    icon: FileCheck,
  },
  {
    id: 3,
    type: 'alert',
    message: 'Sales Outbound UK needs 2 more agents',
    time: '5 hours ago',
    icon: AlertCircle,
  },
  {
    id: 4,
    type: 'employee',
    message: 'Ali Raza assigned to new campaign',
    time: '1 day ago',
    icon: UserPlus,
  },
];

const iconColors = {
  employee: 'bg-primary/10 text-primary',
  leave: 'bg-success/10 text-success',
  alert: 'bg-warning/10 text-warning',
};

export function RecentActivity() {
  return (
    <div className="stat-card">
      <h3 className="text-lg font-semibold text-foreground mb-4">Recent Activity</h3>
      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start gap-3 animate-fade-in">
            <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${iconColors[activity.type as keyof typeof iconColors]}`}>
              <activity.icon className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground">{activity.message}</p>
              <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                <span>{activity.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
