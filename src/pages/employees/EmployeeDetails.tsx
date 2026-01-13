// src/pages/employees/EmployeeDetails.tsx
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Download, FileText } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { toast } from '@/components/ui/sonner';

const BASE_URL = 'http://localhost:5000';

export default function EmployeeDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEmployee = async () => {
      if (!id) return;
      try {
        const res = await axios.get(`/employees/${id}`);
        setEmployee(res.data);
      } catch (err) {
        toast.error('Failed to load employee details');
      } finally {
        setLoading(false);
      }
    };
    fetchEmployee();
  }, [id]);

  if (loading) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-10 w-10 border-3 border-primary border-t-transparent mx-auto"></div>
            <p className="mt-3 text-muted-foreground">Loading...</p>
          </div>
        </div>
      </MainLayout>
    );
  }

  if (!employee) {
    return (
      <MainLayout>
        <div className="text-center py-20">
          <p className="text-lg font-medium text-destructive mb-4">Employee not found</p>
          <Button variant="outline" onClick={() => navigate('/dashboard/hr/employees')}>
            Back to List
          </Button>
        </div>
      </MainLayout>
    );
  }

  const isImageFile = (fileName: string) => {
    const ext = fileName.toLowerCase();
    return ['.jpg', '.jpeg', '.png', '.gif', '.webp'].some(e => ext.endsWith(e));
  };

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto py-6 px-4 relative min-h-screen">
        {/* Back Button - Sky Blue & Pyara */}
        <div className="absolute top-4 right-4 z-10">
          <Button
            onClick={() => navigate(-1)}
            className="bg-sky-500 hover:bg-sky-600 text-white font-medium shadow-lg hover:shadow-xl transition-all duration-300 rounded-full px-5 py-2.5 flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
        </div>

        {/* Main Content */}
        <div className="pt-16">
          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <div className="h-16 w-16 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xl font-semibold shadow-md">
              {employee.fullName.split(' ').map((n: string) => n[0].toUpperCase()).join('')}
            </div>
            <div>
              <h1 className="text-2xl font-semibold">{employee.fullName}</h1>
              <p className="text-base text-muted-foreground">{employee.designation}</p>
            </div>
          </div>

          <Separator className="mb-6" />

          {/* Personal Information */}
          <Card className="mb-6">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">Personal Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Email</p>
                  <p className="font-medium">{employee.email}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Contact</p>
                  <p className="font-medium">{employee.contact}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">CNIC</p>
                  <p className="font-medium">{employee.cnic}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Address</p>
                  <p className="font-medium">{employee.address || '—'}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Joining Date</p>
                  <p className="font-medium">
                    {new Date(employee.joiningDate).toLocaleDateString('en-GB', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Monthly Salary</p>
                  <p className="font-medium text-green-600">
                    PKR {Number(employee.monthlySalary).toLocaleString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Documents */}
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">
                Documents ({employee.documents.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {employee.documents.length === 0 ? (
                <div className="text-center py-10 text-muted-foreground">
                  No documents uploaded
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {employee.documents.map((doc: any) => {
                    const fileUrl = `${BASE_URL}${doc.url}`;
                    const isImg = isImageFile(doc.fileName);

                    return (
                      <div
                        key={doc._id}
                        className="border rounded-md overflow-hidden hover:shadow transition-shadow"
                      >
                        {isImg ? (
                          <div className="h-48 bg-gray-50">
                            <img
                              src={fileUrl}
                              alt={doc.fileName}
                              className="w-full h-full object-contain"
                              onError={(e) => {
                                e.currentTarget.src = '/placeholder.svg';
                              }}
                            />
                          </div>
                        ) : (
                          <div className="h-48 bg-gray-50 flex items-center justify-center">
                            <FileText className="h-16 w-16 text-gray-400" />
                          </div>
                        )}

                        <div className="p-3 bg-background">
                          <p className="text-sm font-medium truncate">{doc.fileName}</p>
                          <p className="text-xs text-muted-foreground mb-3">{doc.type}</p>
                          <a href={fileUrl} download={doc.fileName} className="block">
                            <Button variant="outline" size="sm" className="w-full text-xs">
                              <Download className="mr-1.5 h-3.5 w-3.5" /> Download
                            </Button>
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}