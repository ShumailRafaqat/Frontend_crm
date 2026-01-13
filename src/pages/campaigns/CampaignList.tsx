// src/pages/campaigns/CampaignList.tsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Plus, Eye, Edit, Trash2 } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function CampaignList() {
  const [campaigns, setCampaigns] = useState([]);

  useEffect(() => {
    axios.get('/campaigns')
      .then(res => setCampaigns(res.data))
      .catch(() => toast.error('Failed to load campaigns'));
  }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this campaign?')) return;
    await axios.delete(`/campaigns/${id}`);
    setCampaigns(campaigns.filter(c => c._id !== id));
    toast.success('Campaign deleted');
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Campaigns</h1>
          <Button asChild>
            <Link to="/campaigns/new">
              <Plus className="mr-2 h-5 w-5" /> Add Campaign
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {campaigns.map((campaign) => (
            <div key={campaign._id} className="border rounded-lg p-6 hover:shadow-lg">
              <h3 className="text-xl font-semibold">{campaign.name}</h3>
              <p className="text-muted-foreground">{campaign.clientName}</p>
              <p className="mt-2 capitalize">{campaign.status}</p>
              <div className="flex gap-2 mt-4">
                <Button size="sm" variant="ghost" asChild>
                  <Link to={`/campaigns/${campaign._id}`}><Eye className="h-4 w-4" /></Link>
                </Button>
                <Button size="sm" variant="ghost" asChild>
                  <Link to={`/campaigns/${campaign._id}/edit`}><Edit className="h-4 w-4" /></Link>
                </Button>
                <Button size="sm" variant="ghost" onClick={() => handleDelete(campaign._id)}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}