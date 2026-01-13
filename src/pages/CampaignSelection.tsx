// src/pages/CampaignSelection.tsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Building2, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MainLayout } from '@/components/layout/MainLayout';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';
import { toast } from '@/components/ui/sonner';

export default function CampaignSelection() {
  const navigate = useNavigate();
  const { user, refreshUser } = useAuth();

  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        const res = await axios.get('/campaigns');
        setCampaigns(res.data);
      } catch (err) {
        toast.error('Failed to load campaigns');
      } finally {
        setLoading(false);
      }
    };
    fetchCampaigns();
  }, []);

  const handleSelect = async (campaignId: string) => {
    try {
      await axios.post('/auth/select-campaign', { campaignId });
      await refreshUser();
      toast.success('Campaign selected successfully!');
      navigate('/dashboard');
    } catch (err) {
      toast.error('Failed to select campaign');
    }
  };

  const selectedId = user?.selectedCampaign?._id;

  const getStatusBadge = (status: string) => {
    const base = "px-4 py-1.5 rounded-full font-medium text-sm border";
    switch (status) {
      case 'active':
        return <Badge className={`${base} bg-emerald-100 text-emerald-800 border-emerald-300`}>Active</Badge>;
      case 'upcoming':
        return <Badge className={`${base} bg-blue-100 text-blue-800 border-blue-300`}>Upcoming</Badge>;
      case 'on-hold':
        return <Badge className={`${base} bg-amber-100 text-amber-800 border-amber-300`}>On Hold</Badge>;
      case 'completed':
        return <Badge className={`${base} bg-gray-100 text-gray-700 border-gray-300`}>Completed</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <MainLayout>
      <div className="p-8 max-w-7xl mx-auto">
        <div className="flex justify-between items-start mb-12">
          <div>
            <h1 className="text-4xl font-bold">Campaign Selection</h1>
            <p className="text-xl text-muted-foreground mt-2">Choose or create a campaign to manage</p>
          </div>

          {/* Create Button - Direct to /campaigns/new */}
          <Button
            size="lg"
            onClick={() => navigate('/campaigns/new')}
            className="shadow-lg hover:shadow-xl transition-shadow"
          >
            <Plus className="mr-2 h-5 w-5" /> Create New Campaign
          </Button>
        </div>

        {loading ? (
          <p className="text-center py-20 text-lg">Loading campaigns...</p>
        ) : campaigns.length === 0 ? (
          <div className="text-center py-20">
            <Building2 className="h-20 w-20 text-gray-300 mx-auto mb-6" />
            <h3 className="text-2xl font-semibold text-gray-600 mb-3">No campaigns found</h3>
            <p className="text-muted-foreground mb-8">Create your first campaign to get started</p>
            <Button size="lg" onClick={() => navigate('/campaigns/new')}>
              <Plus className="mr-2 h-5 w-5" /> Create First Campaign
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {campaigns.map((campaign) => {
              const isSelected = selectedId === campaign._id;

              return (
                <Card
                  key={campaign._id}
                  className={cn(
                    "cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-2",
                    isSelected && "ring-4 ring-primary shadow-2xl border-primary"
                  )}
                  onClick={() => handleSelect(campaign._id)}
                >
                  <div className="p-8">
                    {/* Status Badge - More Stylish */}
                    <div className="flex justify-between items-start mb-6">
                      {getStatusBadge(campaign.status)}
                      {isSelected && (
                        <Badge className="bg-primary text-primary-foreground px-3 py-1">
                          Currently Selected
                        </Badge>
                      )}
                    </div>

                    {/* Campaign Name - Blue Color */}
                    <h2 className="text-2xl font-bold mb-3 text-blue-600">
                      {campaign.name}
                    </h2>

                    {/* Client Name */}
                    <p className="text-lg text-muted-foreground mb-8">
                      {campaign.clientName}
                    </p>

                    {/* Select Button - Sky Blue */}
                    <Button
                      className={cn(
                        "w-full text-lg py-6 font-medium transition-all",
                        isSelected
                          ? "bg-primary hover:bg-primary/90 text-white"
                          : "bg-sky-500 hover:bg-sky-600 text-white shadow-lg hover:shadow-xl"
                      )}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelect(campaign._id);
                      }}
                    >
                      {isSelected ? 'Currently Selected ✓' : 'Select Campaign'}
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </MainLayout>
  );
}