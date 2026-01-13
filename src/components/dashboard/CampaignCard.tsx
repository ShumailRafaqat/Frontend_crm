// src/components/dashboard/CampaignCard.tsx
import { Eye, Edit, Users, MapPin, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Campaign } from '@/types/bpo';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface CampaignCardProps {
  campaign: Campaign;
}

const statusStyles = {
  active: 'status-active',
  upcoming: 'status-upcoming',
  'on-hold': 'status-hold',
  completed: 'status-completed',
};

const statusLabels = {
  active: 'Active',
  upcoming: 'Upcoming',
  'on-hold': 'On Hold',
  completed: 'Completed',
};

const typeLabels = {
  call: 'Call Center',
  sales: 'Sales',
  support: 'Support',
  chat: 'Chat',
  email: 'Email',
};

const countryFlags = {
  US: '🇺🇸',
  UK: '🇬🇧',
  AU: '🇦🇺',
  Other: '🌍',
};

export function CampaignCard({ campaign }: CampaignCardProps) {
  const progress = (campaign.assignedAgents / campaign.requiredAgents) * 100;

  return (
    <div className="stat-card group">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className={cn('status-badge', statusStyles[campaign.status])}>
              {statusLabels[campaign.status]}
            </span>
            <span className="text-lg">{countryFlags[campaign.country]}</span>
          </div>
          <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
            {campaign.name}
          </h3>
          <p className="text-sm text-muted-foreground">{campaign.clientName}</p>
        </div>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Users className="h-4 w-4" />
          <span>{campaign.assignedAgents} / {campaign.requiredAgents} Agents</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="h-4 w-4" />
          <span className="capitalize">{campaign.shiftType} Shift</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>{typeLabels[campaign.type]}</span>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-muted-foreground">Agent Capacity</span>
          <span className="font-medium">{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <div className="flex gap-2 pt-3 border-t border-border">
        <Button variant="ghost" size="sm" className="flex-1" asChild>
          <Link to={`/campaigns/${campaign.id}`}>
            <Eye className="h-4 w-4 mr-1" />
            View
          </Link>
        </Button>
        <Button variant="ghost" size="sm" className="flex-1" asChild>
          <Link to={`/campaigns/${campaign.id}/edit`}>
            <Edit className="h-4 w-4 mr-1" />
            Edit
          </Link>
        </Button>
      </div>
    </div>
  );
}
