// src/pages/shipment/AllShipments.tsx
import { useState, useEffect } from 'react';
import {
  Package,
  Truck,
  Search,
  ChevronLeft,
  ChevronRight,
  Globe,
  Eye,
  ExternalLink,
  RefreshCw,
  ChevronDown,
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { ShipmentSidebar } from '@/components/shipment/ShipmentSidebar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import axios from 'axios';
import { toast } from '@/components/ui/sonner';

// STATE OPTIONS - 10 Items
const STATE_OPTIONS = [
  { value: 'did_not_pick_up', label: 'Did not pick up', color: 'bg-red-100 text-red-800 border-red-300' },
  { value: 'requested_callback', label: 'Requested call back', color: 'bg-orange-100 text-orange-800 border-orange-300' },
  { value: 'test_completed', label: 'Test Completed', color: 'bg-amber-100 text-amber-800 border-amber-300' },
  { value: 'in_mailbox', label: 'In Mailbox', color: 'bg-purple-100 text-purple-800 border-purple-300' },
  { value: 'test_verified', label: 'Test Verified', color: 'bg-green-100 text-green-800 border-green-300' },
  { value: 'on_the_way_office', label: 'On the way to office', color: 'bg-blue-100 text-blue-800 border-blue-300' },
  { value: 'number_disconnected', label: 'Number Disconnected', color: 'bg-gray-100 text-gray-800 border-gray-300' },
  { value: 'not_interested', label: 'Not Interested', color: 'bg-pink-100 text-pink-800 border-pink-300' },
  { value: 'not_able_to_reach', label: 'Not Able to Reach', color: 'bg-yellow-100 text-yellow-800 border-yellow-300' },
  { value: 'sent_to_lab', label: 'Sent to Lab', color: 'bg-teal-100 text-teal-800 border-teal-300' },
] as const;

type StateValue = typeof STATE_OPTIONS[number]['value'] | 'not_set';

interface Shipment {
  _id: string;
  fedexId: string;
  uspsReturnId: string;
  state: string;
  lab: string;
  company: string;
  firstName: string;
  lastName: string;
  phone: string;
  outboundStatus: string;
  returnStatus: string;
  manualState: StateValue;
}

export default function AllShipments() {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [filtered, setFiltered] = useState<Shipment[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(null);

  const fetchShipments = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/api/shipments');
      setShipments(res.data);
      setFiltered(res.data);
      setLoading(false);
    } catch (err) {
      console.error('Fetch error:', err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchShipments();
    const interval = setInterval(fetchShipments, 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const lowerSearch = search.toLowerCase();
    const filteredData = shipments.filter(item => 
      Object.values(item).some(value => 
        value && value.toString().toLowerCase().includes(lowerSearch)
      )
    );
    setFiltered(filteredData);
    setCurrentPage(1);
  }, [search, shipments]);

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginated = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getStatusBadge = (status: string = 'N/A') => {
  // Pehle status ko safe banao aur first letter capital karo
  const cleanedStatus = (status || 'N/A').trim();
  const capitalizedStatus = 
    cleanedStatus.charAt(0).toUpperCase() + 
    cleanedStatus.slice(1).toLowerCase();

  const lower = cleanedStatus.toLowerCase();

  if (lower.includes('fetching') || lower.includes('loading') || lower.includes('registering')) {
    return <Badge className="bg-gray-500 text-white animate-pulse">Loading...</Badge>;
  }
  if (lower.includes('delivered') || lower.includes('received')) {
    return <Badge className="bg-green-600 text-white">{capitalizedStatus}</Badge>;
  }
  if (lower.includes('transit') || lower.includes('out for delivery')) {
    return <Badge className="bg-blue-600 text-white">{capitalizedStatus}</Badge>;
  }
  if (lower.includes('pending') || lower.includes('awaiting') || lower.includes('registered')) {
    return <Badge className="bg-yellow-600 text-white">{capitalizedStatus}</Badge>;
  }
  if (lower.includes('delayed') || lower.includes('exception')) {
    return <Badge className="bg-red-600 text-white">{capitalizedStatus}</Badge>;
  }
  if (lower.includes('error') || lower.includes('not found') || lower.includes('not available')) {
    return <Badge className="bg-red-700 text-white">{capitalizedStatus}</Badge>;
  }

  // Default case — first letter capital
  return <Badge className="bg-gray-600 text-white">{capitalizedStatus}</Badge>;
};

  const getStateBadge = (state: string) => {
    if (state === 'not_set') return <Badge variant="secondary" className="px-3 py-1">Not Set</Badge>;

    const option = STATE_OPTIONS.find(s => s.value === state);
    if (!option) return <Badge variant="secondary">Unknown</Badge>;

    return (
      <Badge className={`${option.color} border-2 font-semibold px-4 py-1.5 rounded-lg`}>
        {option.label}
      </Badge>
    );
  };

  const handleStateChange = async (id: string, newValue: string) => {
    try {
      await axios.put(`http://localhost:5000/api/shipments/${id}/state`, { state: newValue });
      fetchShipments();
      toast.success('State updated!');
    } catch (err) {
      console.error('State update error:', err);
      toast.error('Failed to update state');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <ShipmentSidebar />
        <main className="flex-1 ml-20 lg:ml-64 pt-20 px-8 pb-12">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 flex items-center gap-4">
                <Globe className="h-10 w-10 text-sky-600" />
                All Shipments - Live Tracking
              </h1>
              <p className="text-lg text-muted-foreground mt-2">
                Real-time status from TrackingMore API
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={fetchShipments}
              className="gap-2"
            >
              <RefreshCw className="h-4 w-4" />
              Refresh Now
            </Button>
          </div>

          <div className="relative max-w-lg mb-8">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search by name, FedEx, USPS..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 h-12"
            />
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-border overflow-hidden">
            {loading ? (
              <div className="p-20 text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-sky-600 border-t-transparent mx-auto"></div>
                <p className="mt-4 text-muted-foreground">Loading shipments...</p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead>FedEx ID</TableHead>
                    <TableHead>Outbound Status</TableHead>
                    <TableHead>USPS Return ID</TableHead>
                    <TableHead>Return Status</TableHead>
                    <TableHead>Patient Name</TableHead>
                    <TableHead>State</TableHead>
                    <TableHead>Lab</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Current State</TableHead>
                    <TableHead className="text-center">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginated.map((item) => (
                    <TableRow key={item._id} className="hover:bg-muted/30">
                      <TableCell className="font-mono text-sm">{item.fedexId}</TableCell>
                      <TableCell>{getStatusBadge(item.outboundStatus)}</TableCell>
                      <TableCell className="font-mono text-sm">{item.uspsReturnId || '-'}</TableCell>
                      <TableCell>{getStatusBadge(item.returnStatus)}</TableCell>
                      <TableCell className="font-medium">
                        {item.firstName} {item.lastName}
                      </TableCell>
                      <TableCell>{item.state}</TableCell>
                      <TableCell>{item.lab}</TableCell>
                      <TableCell>{item.phone}</TableCell>

                      <TableCell className="py-3">
                        <div className="flex items-center gap-2">
                          {getStateBadge(item.manualState)}

                          <Select
                            value={item.manualState}
                            onValueChange={(value) => handleStateChange(item._id, value)}
                          >
                            <SelectTrigger className="h-8 w-9 border-0 bg-transparent hover:bg-muted rounded-md -ml-2">
                              <ChevronDown className="h-4 w-4 text-gray-700 hover:text-gray-900 transition-colors" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="not_set">
                                <span className="text-gray-500">Not Set</span>
                              </SelectItem>
                              {STATE_OPTIONS.map((option) => (
                                <SelectItem key={option.value} value={option.value}>
                                  <div className="flex items-center gap-3">
                                    <div className={`w-5 h-5 rounded-md border-2 ${option.color.split(' ')[0]}`} />
                                    <span className="font-medium">{option.label}</span>
                                  </div>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </TableCell>

                      <TableCell className="text-center">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => setSelectedShipment(item)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </div>

          {/* Pagination */}
          {!loading && filtered.length > itemsPerPage && (
            <div className="flex items-center justify-between mt-8">
              <p className="text-sm text-muted-foreground">
                Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filtered.length)} of {filtered.length}
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {/* View Detail Dialog */}
          {selectedShipment && (
            <Dialog open={!!selectedShipment} onOpenChange={() => setSelectedShipment(null)}>
              <DialogContent className="max-w-4xl">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold flex items-center gap-3">
                    <Package className="h-8 w-8 text-sky-600" />
                    Shipment Details
                  </DialogTitle>
                  <DialogDescription>
                    Full information and live status
                  </DialogDescription>
                </DialogHeader>

                <div className="mt-6 space-y-8">
                  {/* Patient Info */}
                  <div className="bg-muted/30 rounded-xl p-6">
                    <h3 className="font-semibold text-lg mb-4">Patient Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Full Name</p>
                        <p className="text-lg font-medium">
                          {selectedShipment.firstName} {selectedShipment.lastName}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Phone</p>
                        <p className="text-lg">{selectedShipment.phone || '-'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">State</p>
                        <p className="text-lg">{selectedShipment.state || '-'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Lab</p>
                        <p className="text-lg">{selectedShipment.lab || '-'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Company</p>
                        <p className="text-lg">{selectedShipment.company || '-'}</p>
                      </div>
                    </div>
                  </div>

                  {/* Tracking Sections */}
                  <div className="grid lg:grid-cols-2 gap-6">
                    <div className="bg-blue-50/70 rounded-xl p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-xl flex items-center gap-3">
                          <Truck className="h-7 w-7 text-blue-700" />
                          Outbound - FedEx
                        </h3>
                        {getStatusBadge(selectedShipment.outboundStatus)}
                      </div>
                      <p className="text-sm mb-4">
                        Tracking Number: <span className="font-mono font-bold text-blue-800">{selectedShipment.fedexId || 'Not Available'}</span>
                      </p>
                      {selectedShipment.fedexId && (
                        <a
                          href={`https://www.fedex.com/fedextrack/?trknbr=${selectedShipment.fedexId}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-blue-600 hover:underline font-medium"
                        >
                          <ExternalLink className="h-5 w-5" />
                          View Full Tracking on FedEx
                        </a>
                      )}
                    </div>

                    <div className="bg-green-50/70 rounded-xl p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-xl flex items-center gap-3">
                          <Package className="h-7 w-7 text-green-700" />
                          Return - USPS
                        </h3>
                        {getStatusBadge(selectedShipment.returnStatus)}
                      </div>
                      <p className="text-sm mb-4">
                        Tracking Number: <span className="font-mono font-bold text-green-800">{selectedShipment.uspsReturnId || 'Not Available'}</span>
                      </p>
                      {selectedShipment.uspsReturnId && (
                        <a
                          href={`https://tools.usps.com/go/TrackConfirmAction?tLabels=${selectedShipment.uspsReturnId}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-green-600 hover:underline font-medium"
                        >
                          <ExternalLink className="h-5 w-5" />
                          View Full Tracking on USPS
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          )}
        </main>
      </div>
    </div>
  );
}