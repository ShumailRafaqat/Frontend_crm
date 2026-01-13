// src/pages/campaigns/CampaignForm.tsx
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Megaphone } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';

export default function CampaignForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    name: '',
    clientName: '',
    country: 'US' as 'US' | 'UK' | 'AU' | 'Other',
    type: 'call' as 'call' | 'sales' | 'support' | 'chat' | 'email',
    shiftType: 'day' as 'day' | 'night' | 'custom',
    customShiftStart: '',
    customShiftEnd: '',
    requiredAgents: 10,
    startDate: '',
    endDate: '',
    targetKPIs: '',
    incentiveStructure: '',
    status: 'upcoming' as 'active' | 'upcoming' | 'on-hold' | 'completed',
  });

  const [loading, setLoading] = useState(false);

  // If editing, fetch existing campaign
  useEffect(() => {
    if (isEditing && id) {
      setLoading(true);
      axios.get(`/campaigns/${id}`)
        .then(res => {
          const data = res.data;
          setFormData({
            name: data.name || '',
            clientName: data.clientName || '',
            country: data.country || 'US',
            type: data.type || 'call',
            shiftType: data.shiftType || 'day',
            customShiftStart: data.customShiftStart || '',
            customShiftEnd: data.customShiftEnd || '',
            requiredAgents: data.requiredAgents || 10,
            startDate: data.startDate?.slice(0,10) || '',
            endDate: data.endDate?.slice(0,10) || '',
            targetKPIs: data.targetKPIs || '',
            incentiveStructure: data.incentiveStructure || '',
            status: data.status || 'upcoming',
          });
        })
        .catch(() => toast.error('Failed to load campaign'))
        .finally(() => setLoading(false));
    }
  }, [id, isEditing]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isEditing) {
        await axios.put(`/campaigns/${id}`, formData);
        toast.success('Campaign updated successfully!');
      } else {
        await axios.post('/campaigns', formData);
        toast.success('Campaign created successfully!');
      }
      navigate('/campaigns');
    } catch (err) {
      toast.error('Failed to save campaign');
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="max-w-5xl mx-auto space-y-8 py-8">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('/campaigns')}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">
              {isEditing ? 'Edit Campaign' : 'Add New Campaign'}
            </h1>
            <p className="text-muted-foreground">
              {isEditing ? 'Update campaign details' : 'Create a new BPO campaign'}
            </p>
          </div>
        </div>

        {loading && <p>Loading...</p>}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Campaign Name *</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Input
                value={formData.clientName}
                onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                required
              />
            </div>
          </div>

          {/* Location & Type */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Country</Label>
              <Select value={formData.country} onValueChange={(v: any) => setFormData({ ...formData, country: v })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="US"> United States</SelectItem>
                  <SelectItem value="UK"> United Kingdom</SelectItem>
                  <SelectItem value="AU"> Australia</SelectItem>
                  <SelectItem value="Other"> Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Campaign Type</Label>
              <Select value={formData.type} onValueChange={(v: any) => setFormData({ ...formData, type: v })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="call"> Call Center</SelectItem>
                  <SelectItem value="sales"> Sales</SelectItem>
                  <SelectItem value="support"> Support</SelectItem>
                  <SelectItem value="chat"> Chat</SelectItem>
                  <SelectItem value="email"> Email</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Shift & Agents */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Shift Type</Label>
              <Select value={formData.shiftType} onValueChange={(v: any) => setFormData({ ...formData, shiftType: v })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="day"> Day</SelectItem>
                  <SelectItem value="night"> Night</SelectItem>
                  <SelectItem value="custom"> Custom</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Required Agents</Label>
              <Input
                type="number"
                min="1"
                value={formData.requiredAgents}
                onChange={(e) => setFormData({ ...formData, requiredAgents: parseInt(e.target.value) || 0 })}
                required
              />
            </div>
          </div>

          {formData.shiftType === 'custom' && (
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Shift Start</Label>
                <Input type="time" value={formData.customShiftStart} onChange={(e) => setFormData({ ...formData, customShiftStart: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Shift End</Label>
                <Input type="time" value={formData.customShiftEnd} onChange={(e) => setFormData({ ...formData, customShiftEnd: e.target.value })} />
              </div>
            </div>
          )}

          {/* Dates & Status */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label>Start Date *</Label>
              <Input type="date" value={formData.startDate} onChange={(e) => setFormData({ ...formData, startDate: e.target.value })} required />
            </div>
            <div className="space-y-2">
              <Label>End Date *</Label>
              <Input type="date" value={formData.endDate} onChange={(e) => setFormData({ ...formData, endDate: e.target.value })} required />
            </div>
            <div className="space-y-2">
              <Label>Status</Label>
              <Select value={formData.status} onValueChange={(v: any) => setFormData({ ...formData, status: v })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="upcoming">Upcoming</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="on-hold">On Hold</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          
         
          <div className="flex justify-end gap-4">
            <Button type="button" variant="outline" onClick={() => navigate('/campaigns')}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? 'Saving...' : (isEditing ? 'Update Campaign' : 'Create Campaign')}
            </Button>
          </div>
        </form>
      </div>
    </MainLayout>
  );
}