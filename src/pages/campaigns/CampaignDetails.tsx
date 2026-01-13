// src/pages/campaigns/CampaignDetails.tsx
import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Edit, Calendar, Target, DollarSign, MapPin, Phone, Clock } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/components/ui/sonner';
import { cn } from '@/lib/utils';

const statusStyles = {
  active: 'bg-green-100 text-green-800',
  upcoming: 'bg-blue-100 text-blue-800',
  'on-hold': 'bg-yellow-100 text-yellow-800',
  completed: 'bg-gray-100 text-gray-800',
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

export default function CampaignDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [campaign, setCampaign] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCampaign = async () => {
      if (!id) return;

      try {
        const res = await axios.get(`/campaigns/${id}`);
        setCampaign(res.data);
      } catch (err) {
        toast.error('Failed to load campaign details');
      } finally {
        setLoading(false);
      }
    };

    fetchCampaign();
  }, [id]);

  if (loading) {
    return (
      <MainLayout>
        <div className="text-center py-20">Loading campaign details...</div>
      </MainLayout>
    );
  }

  if (!campaign) {
    return (
      <MainLayout>
        <div className="text-center py-20">
          <p className="text-xl text-destructive">Campaign not found</p>
          <Button variant="link" onClick={() => navigate('/campaigns')}>
            Back to Campaigns
          </Button>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate('/campaigns')}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-3xl font-bold">{campaign.name}</h1>
                <Badge className={cn(statusStyles[campaign.status])}>
                  {statusLabels[campaign.status]}
                </Badge>
              </div>
              <p className="text-xl text-muted-foreground">{campaign.clientName}</p>
            </div>
          </div>
          <Button asChild>
            <Link to={`/campaigns/${id}/edit`}>
              <Edit className="h-4 w-4 mr-2" />
              Edit Campaign
            </Link>
          </Button>
        </div>

        {/* Basic Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="stat-card">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Country</p>
                <p className="font-semibold">{countryFlags[campaign.country]} {campaign.country}</p>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Phone className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Type</p>
                <p className="font-semibold">{typeLabels[campaign.type]}</p>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Shift</p>
                <p className="font-semibold capitalize">{campaign.shiftType}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Details Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Duration */}
          <div className="stat-card">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              Campaign Duration
            </h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Start Date</p>
                <p className="font-medium">{new Date(campaign.startDate).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">End Date</p>
                <p className="font-medium">{new Date(campaign.endDate).toLocaleDateString()}</p>
              </div>
            </div>
          </div>

          {/* Target KPIs */}
          {campaign.targetKPIs && (
            <div className="stat-card">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                Target KPIs
              </h3>
              <p className="text-sm text-muted-foreground whitespace-pre-line">
                {campaign.targetKPIs}
              </p>
            </div>
          )}

          {/* Incentive Structure */}
          {campaign.incentiveStructure && (
            <div className="stat-card">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-primary" />
                Incentive Structure
              </h3>
              <p className="text-sm text-muted-foreground whitespace-pre-line">
                {campaign.incentiveStructure}
              </p>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}