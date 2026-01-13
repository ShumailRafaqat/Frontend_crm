// src/pages/employees/EditEmployee.tsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import {
  User,
  Briefcase,
  FileText,
  Save,
  ArrowLeft,
  Upload,
  X,
  CheckCircle,
} from 'lucide-react';

import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/components/ui/sonner';
import { cn } from '@/lib/utils';

const departments = [
  "Human Resources",
  "IT",
  "Finance",
  "Operations",
  "QA",
  "Support",
  "Sales",
  "Marketing",
];

const documentTypes = [
  "CNIC Front",
  "CNIC Back",
  "Offer Letter",
  "Employment Contract",
  "Resume",
  "Educational Certificate",
  "Bank Details",
];

export default function EditEmployee() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("basic");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    cnic: "",
    contact: "",
    email: "",
    address: "",
    designation: "",
    department: "",
    joiningDate: "",
    monthlySalary: "",
  });

  const [existingDocuments, setExistingDocuments] = useState<any[]>([]);
  const [newDocuments, setNewDocuments] = useState<Map<string, File>>(new Map());

  useEffect(() => {
    const fetchEmployee = async () => {
      if (!id) return;
      try {
        const res = await axios.get(`/employees/${id}`);
        const emp = res.data;

        setFormData({
          fullName: emp.fullName || "",
          cnic: emp.cnic || "",
          contact: emp.contact || "",
          email: emp.email || "",
          address: emp.address || "",
          designation: emp.designation || "",
          department: emp.department || "",
          joiningDate: emp.joiningDate ? emp.joiningDate.slice(0, 10) : "",
          monthlySalary: emp.monthlySalary || "",
        });

        setExistingDocuments(emp.documents || []);
      } catch (err) {
        toast.error('Failed to load employee');
        navigate('/dashboard/hr/employees');
      } finally {
        setLoading(false);
      }
    };

    fetchEmployee();
  }, [id, navigate]);

  const handleNewFile = (type: string, file: File | null) => {
    if (file) {
      setNewDocuments(new Map(newDocuments.set(type, file)));
    }
  };

  const removeNewFile = (type: string) => {
    const updated = new Map(newDocuments);
    updated.delete(type);
    setNewDocuments(updated);
  };

  const handleSubmit = async () => {
    setSaving(true);
    const data = new FormData();

    // Append updated form fields
    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, value.toString());
    });

    // Append new documents
    newDocuments.forEach((file) => {
      data.append('documents', file);
    });

    try {
      await axios.put(`/employees/${id}`, data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('Employee updated successfully!');
      navigate('/dashboard/hr/employees');
    } catch (err) {
      toast.error('Failed to update employee');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <MainLayout>
        <div className="text-center py-20">Loading employee...</div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto py-8 pb-20"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
              <ArrowLeft className="h-6 w-6" />
            </Button>
            <div>
              <h1 className="text-4xl font-bold">Edit Employee</h1>
              <p className="text-muted-foreground">Update employee information</p>
            </div>
          </div>
          <Button
            size="lg"
            className="shadow-lg"
            onClick={handleSubmit}
            disabled={saving}
          >
            <Save className="mr-2 h-5 w-5" />
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-3 mb-8">
            <TabsTrigger value="basic" className="text-lg gap-2">
              <User className="h-5 w-5" /> Basic Info
            </TabsTrigger>
            <TabsTrigger value="job" className="text-lg gap-2">
              <Briefcase className="h-5 w-5" /> Job Details
            </TabsTrigger>
            <TabsTrigger value="documents" className="text-lg gap-2">
              <FileText className="h-5 w-5" /> Documents
            </TabsTrigger>
          </TabsList>

          {/* Basic Info */}
          <TabsContent value="basic">
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-3">
                  <User className="h-7 w-7 text-primary" />
                  Personal Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-lg">Full Name</Label>
                    <Input value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-lg">CNIC</Label>
                    <Input value={formData.cnic} onChange={e => setFormData({...formData, cnic: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-lg">Contact Number</Label>
                    <Input value={formData.contact} onChange={e => setFormData({...formData, contact: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-lg">Email</Label>
                    <Input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label className="text-lg">Address</Label>
                    <Input value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Job Details */}
          <TabsContent value="job">
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-3">
                  <Briefcase className="h-7 w-7 text-primary" />
                  Job & Salary Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-lg">Designation</Label>
                    <Input value={formData.designation} onChange={e => setFormData({...formData, designation: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-lg">Department</Label>
                    <Select value={formData.department} onValueChange={v => setFormData({...formData, department: v})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {departments.map(dept => (
                          <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-lg">Joining Date</Label>
                    <Input type="date" value={formData.joiningDate} onChange={e => setFormData({...formData, joiningDate: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-lg">Monthly Salary (PKR)</Label>
                    <Input type="number" value={formData.monthlySalary} onChange={e => setFormData({...formData, monthlySalary: e.target.value})} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Documents */}
          <TabsContent value="documents">
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-3">
                  <FileText className="h-7 w-7 text-primary" />
                  Documents
                </CardTitle>
                <p className="text-muted-foreground">
                  Existing documents are shown below. Add new ones if needed.
                </p>
              </CardHeader>
              <CardContent>
                {/* Existing Documents */}
                {existingDocuments.length > 0 && (
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold mb-4">Current Documents</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {existingDocuments.map((doc: any) => (
                        <div key={doc._id} className="border rounded-lg p-4 bg-green-50 border-green-300">
                          <p className="font-medium">{doc.fileName}</p>
                          <p className="text-sm text-muted-foreground">{doc.type}</p>
                          <a
                            href={`http://localhost:5000${doc.url}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary text-sm underline mt-2 inline-block"
                          >
                            View/Download
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Add New Documents */}
                <h3 className="text-lg font-semibold mb-4">Add New Documents</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {documentTypes.map((type) => {
                    const uploaded = newDocuments.has(type);
                    const alreadyExists = existingDocuments.some((d: any) => d.type === type);

                    return (
                      <div
                        key={type}
                        className={cn(
                          "border-2 rounded-xl p-8 text-center transition-all",
                          uploaded ? "border-green-500 bg-green-50" : "border-dashed border-gray-300",
                          alreadyExists && "opacity-60"
                        )}
                      >
                        <Label className="block mb-2 font-medium">{type}</Label>
                        {alreadyExists && (
                          <Badge variant="secondary" className="mb-3">Already Uploaded</Badge>
                        )}
                        {uploaded ? (
                          <>
                            <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                            <p className="font-semibold text-green-700 mb-2">Ready to upload</p>
                            <p className="text-sm truncate mb-4">{newDocuments.get(type)?.name}</p>
                            <Button variant="ghost" size="sm" onClick={() => removeNewFile(type)}>
                              <X className="h-5 w-5" />
                            </Button>
                          </>
                        ) : (
                          <>
                            <Upload className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                            <Input
                              type="file"
                              accept=".pdf,.jpg,.png"
                              className="cursor-pointer"
                              onChange={(e) => handleNewFile(type, e.target.files?.[0] || null)}
                              disabled={alreadyExists}
                            />
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </MainLayout>
  );
}