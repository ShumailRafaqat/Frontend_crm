// src/pages/shipment/Reports.tsx
import { useState, useEffect } from 'react';
import { FileBarChart, Download, Calendar, Filter } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { ShipmentSidebar } from '@/components/shipment/ShipmentSidebar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import axios from 'axios';

export default function Reports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState({ start: '', end: '' });

  const fetchReports = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/api/shipments/reports', {
        params: dateRange
      });
      setReports(res.data);
      setLoading(false);
    } catch (err) {
      console.error('Reports fetch error:', err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleExport = () => {
    // CSV export logic (simple example)
    const csvContent = "data:text/csv;charset=utf-8," 
      + "FedEx ID,USPS ID,Patient Name,Status,Date\n"
      + reports.map(r => `${r.fedexId},${r.uspsReturnId},${r.firstName} ${r.lastName},${r.outboundStatus},${r.lastUpdated}`).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "shipment_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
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
                <FileBarChart className="h-10 w-10 text-sky-600" />
                Shipment Reports
              </h1>
              <p className="text-lg text-muted-foreground mt-2">
                Analyze shipment data • Export reports
              </p>
            </div>

            <Button onClick={handleExport} className="gap-2">
              <Download className="h-4 w-4" />
              Export CSV
            </Button>
          </div>

          {/* Filters */}
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-border mb-8">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Start Date
                </label>
                <Input
                  type="date"
                  value={dateRange.start}
                  onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  End Date
                </label>
                <Input
                  type="date"
                  value={dateRange.end}
                  onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                />
              </div>
              <div className="flex items-end">
                <Button onClick={fetchReports} className="gap-2">
                  <Filter className="h-4 w-4" />
                  Apply Filter
                </Button>
              </div>
            </div>
          </div>

          {/* Reports Table */}
          <div className="bg-white rounded-2xl shadow-lg border border-border overflow-hidden">
            {loading ? (
              <div className="p-20 text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-sky-600 border-t-transparent mx-auto"></div>
                <p className="mt-4 text-muted-foreground">Loading reports...</p>
              </div>
            ) : reports.length === 0 ? (
              <div className="p-20 text-center text-muted-foreground">
                No reports found in this date range
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead>FedEx ID</TableHead>
                    <TableHead>USPS ID</TableHead>
                    <TableHead>Patient</TableHead>
                    <TableHead>Outbound Status</TableHead>
                    <TableHead>Return Status</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {reports.map((report) => (
                    <TableRow key={report._id}>
                      <TableCell>{report.fedexId || '-'}</TableCell>
                      <TableCell>{report.uspsReturnId || '-'}</TableCell>
                      <TableCell>{report.firstName} {report.lastName}</TableCell>
                      <TableCell>{report.outboundStatus}</TableCell>
                      <TableCell>{report.returnStatus}</TableCell>
                      <TableCell>{new Date(report.lastUpdated).toLocaleDateString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}