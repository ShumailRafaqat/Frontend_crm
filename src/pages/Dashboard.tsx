// src/pages/Index.tsx  (ya Dashboard.tsx – jo bhi naam hai)
import { useState, useEffect } from 'react';
import axios from 'axios';
import { Megaphone, Users, Calendar, Plus, Building2 } from 'lucide-react'; // ← Building2 icon add kiya
import { Link } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/sonner';
import { useAuth } from '@/context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    activeCampaigns: 0,
    totalEmployees: 0,
    pendingLeaves: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [campaignRes, employeeRes] = await Promise.all([
          axios.get('/campaigns'),
          axios.get('/employees'),
        ]);

        const activeCampaigns = campaignRes.data.filter((c: any) => c.status === 'active').length;
        const totalEmployees = employeeRes.data.length;

        setStats({
          activeCampaigns,
          totalEmployees,
          pendingLeaves: 0,
        });
      } catch (err) {
        toast.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <MainLayout>
      <div className="space-y-8 pb-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground mt-2">
              Welcome back, {user?.fullName || 'User'}! Here's your overview.
            </p>
          </div>

          {/* Buttons Group - 3 Professional Buttons with Icons */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            {/* Select Campaign Button */}
            <Button asChild size="lg" variant="outline" className="shadow-md hover:shadow-lg transition-shadow">
              <Link to="/campaign-selection">
                <Building2 className="mr-2 h-5 w-5" />
                Select Campaign
              </Link>
            </Button>

            {/* Add Campaign Button */}
            <Button asChild size="lg" className="shadow-md hover:shadow-lg transition-shadow">
              <Link to="/campaigns/new">
                <Plus className="mr-2 h-5 w-5" />
                Add Campaign
              </Link>
            </Button>

            {/* Add Employee Button */}
            <Button asChild size="lg" className="shadow-md hover:shadow-lg transition-shadow">
              <Link to="/dashboard/hr/employees/new">
                <Users className="mr-2 h-5 w-5" />
                Add Employee
              </Link>
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">Loading dashboard stats...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 bg-card rounded-xl border shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Campaigns</p>
                  <p className="text-3xl font-bold mt-2">{stats.activeCampaigns}</p>
                </div>
                <Megaphone className="w-12 h-12 text-primary opacity-20" />
              </div>
            </div>

            <div className="p-6 bg-card rounded-xl border shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Employees</p>
                  <p className="text-3xl font-bold mt-2">{stats.totalEmployees}</p>
                </div>
                <Users className="w-12 h-12 text-primary opacity-20" />
              </div>
            </div>

            <div className="p-6 bg-card rounded-xl border shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending Leaves</p>
                  <p className="text-3xl font-bold mt-2">{stats.pendingLeaves}</p>
                </div>
                <Calendar className="w-12 h-12 text-primary opacity-20" />
              </div>
            </div>
          </div>
        )}

        {/* Quick Actions & Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">
          <div>
            <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
            <div className="space-y-4">
              <Button variant="outline" className="w-full justify-start hover:shadow-md transition-shadow" asChild>
                <Link to="/campaigns">
                  <Megaphone className="mr-3 h-5 w-5" /> Manage Campaigns
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start hover:shadow-md transition-shadow" asChild>
                <Link to="/dashboard/hr/employees">
                  <Users className="mr-3 h-5 w-5" /> View Employees
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start hover:shadow-md transition-shadow" asChild>
                <Link to="/campaign-selection">
                  <Building2 className="mr-3 h-5 w-5" /> Change Campaign
                </Link>
              </Button>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
            <div className="bg-card rounded-xl border p-8 text-center shadow-sm">
              <p className="text-muted-foreground">
                Activity log coming soon...
              </p>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}