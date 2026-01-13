// src/pages/shipment/ShipmentDashboard.tsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Package,
  Truck,
  CheckCircle,
  Clock,
  AlertCircle,
  Send,
  RefreshCw,
  ArrowRight,
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { ShipmentSidebar } from '@/components/shipment/ShipmentSidebar';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/sonner';
import { cn } from '@/lib/utils';
import axios from 'axios';

const API_BASE = 'http://localhost:5000/api/shipments'; // Backend URL

// Stats structure jo backend se aayega
interface DashboardStats {
  totalShipments: number;
  inTransit: number;
  delivered: number;
  pending: number;
  delayed: number;
  outForDelivery: number;
}

// Card design data
const statCards = [
  { key: 'totalShipments', title: 'Total Shipments', icon: Package, color: 'text-sky-600', bg: 'from-sky-50 to-sky-100' },
  { key: 'inTransit', title: 'In Transit', icon: Truck, color: 'text-blue-600', bg: 'from-blue-50 to-blue-100' },
  { key: 'delivered', title: 'Delivered', icon: CheckCircle, color: 'text-green-600', bg: 'from-green-50 to-green-100' },
  { key: 'pending', title: 'Pending / Awaiting', icon: Clock, color: 'text-yellow-600', bg: 'from-yellow-50 to-yellow-100' },
  { key: 'delayed', title: 'Delayed / Exception', icon: AlertCircle, color: 'text-red-600', bg: 'from-red-50 to-red-100' },
  { key: 'outForDelivery', title: 'Out for Delivery', icon: Send, color: 'text-indigo-600', bg: 'from-indigo-50 to-indigo-100' },
];

export default function ShipmentDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalShipments: 0,
    inTransit: 0,
    delivered: 0,
    pending: 0,
    delayed: 0,
    outForDelivery: 0,
  });

  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const navigate = useNavigate();

  const fetchStats = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE}/stats`);
      setStats(res.data);
      setLastUpdated(new Date());
      // toast.success('Dashboard refreshed');
    } catch (err) {
      console.error('Stats fetch failed:', err);
      toast.error('Failed to load dashboard stats');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 60000); // Har 1 minute auto-refresh

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <Header />

      <div className="flex">
        <ShipmentSidebar />

        <main className="flex-1 ml-20 lg:ml-64 pt-20 px-6 pb-12">
          {/* Header Section */}
          <div className="mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
                Shipment Dashboard
              </h1>
              <p className="text-lg text-muted-foreground mt-2">
                Real-time overview from database •{' '}
                {lastUpdated
                  ? `Last updated ${lastUpdated.toLocaleTimeString()}`
                  : 'Loading...'}
              </p>
            </div>

            <Button
              onClick={fetchStats}
              disabled={loading}
              variant="outline"
              className="gap-2 shadow-sm"
            >
              <RefreshCw
                className={cn('h-4 w-4', loading && 'animate-spin')}
              />
              Refresh
            </Button>
          </div>

          {/* Stats Grid - Real Data */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5">
            {statCards.map((card) => {
              const value = stats[card.key as keyof DashboardStats] || 0;
              return (
                <div
                  key={card.key}
                  className={cn(
                    'relative bg-gradient-to-br rounded-2xl shadow-md p-6 border border-gray-200/70',
                    'hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group overflow-hidden',
                    `bg-gradient-to-br ${card.bg}`
                  )}
                >
                  {/* Subtle icon background */}
                  <div className="absolute -right-8 -top-8 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                    <card.icon className="w-28 h-28" />
                  </div>

                  <div className="relative flex items-start justify-between">
                    <div
                      className={cn(
                        'p-3.5 rounded-xl shadow-sm',
                        loading ? 'bg-gray-200' : 'bg-white/80 backdrop-blur-sm'
                      )}
                    >
                      <card.icon
                        className={cn(
                          'w-8 h-8',
                          loading ? 'text-gray-400' : card.color
                        )}
                      />
                    </div>

                    {loading && (
                      <div className="animate-spin rounded-full h-6 w-6 border-4 border-gray-300 border-t-sky-500" />
                    )}
                  </div>

                  <p className="mt-5 text-sm font-medium text-gray-600">
                    {card.title}
                  </p>
                  <p
                    className={cn(
                      'text-4xl font-bold mt-1 tracking-tight',
                      loading ? 'text-gray-400' : 'text-gray-900'
                    )}
                  >
                    {loading ? '•••' : value.toLocaleString()}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Open Shipments Button + Placeholder */}
          <div className="mt-12 bg-white rounded-2xl shadow-lg border border-gray-200 p-8 text-center">
            <Package className="w-20 h-20 text-sky-200 mx-auto mb-6" />
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">
              View All Shipments
            </h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Detailed list with patient info, FedEx/USPS tracking, search, pagination, manual states & live updates
            </p>

            <Button
              size="lg"
              className="bg-sky-600 hover:bg-sky-700 text-white gap-2 px-8 py-6 text-lg shadow-md"
              onClick={() => navigate('/dashboard/shipment/all')} // ← Yeh link sahi kar do
            >
              Open All Shipments
              <ArrowRight className="h-5 w-5" />
            </Button>
          </div>

          {/* Optional future section */}
          <div className="mt-10 text-center text-sm text-muted-foreground">
            More features coming: Delivery timeline • Map view • Notifications
          </div>
        </main>
      </div>
    </div>
  );
}