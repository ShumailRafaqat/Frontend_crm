// src/pages/employees/AddEmployee.tsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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
  DollarSign,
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

const documentList = [
  { type: "CNIC Front", required: true },
  { type: "CNIC Back", required: true },
  { type: "Offer Letter", required: true },
  { type: "Employment Contract", required: true },
  { type: "Resume", required: true },
  { type: "Educational Certificate", required: false },
  { type: "Bank Details", required: false },
];

export default function AddEmployee() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("basic");
  const [loading, setLoading] = useState(false);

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

  const [documents, setDocuments] = useState<Map<string, File>>(new Map());

  const handleFileUpload = (type: string, file: File | null) => {
    if (file) {
      setDocuments(new Map(documents.set(type, file)));
    }
  };

  const removeDocument = (type: string) => {
    const newDocs = new Map(documents);
    newDocs.delete(type);
    setDocuments(newDocs);
  };

  const handleSubmit = async () => {
    // Validation
    const requiredFields = ["fullName", "cnic", "contact", "email", "designation", "department", "joiningDate", "monthlySalary"];
    const missing = requiredFields.filter(field => !formData[field as keyof typeof formData]);
    if (missing.length > 0) {
      toast.error("Please fill all required fields");
      return;
    }

    const requiredDocs = documentList.filter(d => d.required).map(d => d.type);
    const missingDocs = requiredDocs.filter(doc => !documents.has(doc));
    if (missingDocs.length > 0) {
      toast.error(`Please upload required documents: ${missingDocs.join(", ")}`);
      return;
    }

    setLoading(true);

    const data = new FormData();
    // Append form fields
    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, value);
    });
    // Append documents
    documents.forEach((file, type) => {
      data.append('documents', file);
    });

    try {
      await axios.post('/employees', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('Employee added successfully!');
      navigate('/dashboard/hr/employees');
    } catch (err) {
      toast.error('Failed to add employee');
    } finally {
      setLoading(false);
    }
  };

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
              <h1 className="text-4xl font-bold">Add New Employee</h1>
              <p className="text-muted-foreground">Onboard a new team member</p>
            </div>
          </div>
          <Button
            size="lg"
            className="shadow-lg"
            onClick={handleSubmit}
            disabled={loading}
          >
            <Save className="mr-2 h-5 w-5" />
            {loading ? 'Saving...' : 'Save Employee'}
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

          {/* Basic Info Tab */}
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
                    <Label className="text-lg">Full Name *</Label>
                    <Input
                      placeholder="Ahmed Khan"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-lg">CNIC *</Label>
                    <Input
                      placeholder="35201-1234567-1"
                      value={formData.cnic}
                      onChange={(e) => setFormData({ ...formData, cnic: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-lg">Contact Number *</Label>
                    <Input
                      placeholder="+92 300 1234567"
                      value={formData.contact}
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-lg">Email *</Label>
                    <Input
                      type="email"
                      placeholder="ahmed@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label className="text-lg">Address</Label>
                    <Input
                      placeholder="House no, Street, City"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Job Details Tab */}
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
                    <Label className="text-lg">Designation *</Label>
                    <Input
                      placeholder="Customer Support Agent"
                      value={formData.designation}
                      onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-lg">Department *</Label>
                    <Select value={formData.department} onValueChange={(v) => setFormData({ ...formData, department: v })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent>
                        {departments.map((dept) => (
                          <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-lg">Joining Date *</Label>
                    <Input
                      type="date"
                      value={formData.joiningDate}
                      onChange={(e) => setFormData({ ...formData, joiningDate: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-lg">Monthly Salary (PKR) *</Label>
                    <Input
                      type="number"
                      placeholder="50000"
                      value={formData.monthlySalary}
                      onChange={(e) => setFormData({ ...formData, monthlySalary: e.target.value })}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Documents Tab */}
          <TabsContent value="documents">
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-3">
                  <FileText className="h-7 w-7 text-primary" />
                  Upload Documents
                </CardTitle>
                <p className="text-muted-foreground">
                  Upload required documents. Optional ones can be added later.
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {documentList.map((doc) => {
                    const uploaded = documents.has(doc.type);
                    return (
                      <div
                        key={doc.type}
                        className={cn(
                          "relative border-2 rounded-xl p-8 text-center transition-all hover:shadow-lg",
                          uploaded ? "border-green-500 bg-green-50" : "border-dashed border-gray-300",
                          doc.required && "ring-2 ring-orange-300 ring-offset-2"
                        )}
                      >
                        <div className="mb-4">
                          {doc.required ? (
                            <Badge variant="destructive" className="mb-3">Required</Badge>
                          ) : (
                            <Badge variant="secondary" className="mb-3">Optional</Badge>
                          )}
                        </div>

                        {uploaded ? (
                          <>
                            <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                            <p className="font-semibold text-green-700 mb-2">Uploaded</p>
                            <p className="text-sm text-muted-foreground truncate mb-4">
                              {documents.get(doc.type)?.name}
                            </p>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-destructive"
                              onClick={() => removeDocument(doc.type)}
                            >
                              <X className="h-5 w-5" />
                            </Button>
                          </>
                        ) : (
                          <>
                            <Upload className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                            <p className="font-semibold mb-2">{doc.type}</p>
                            <p className="text-sm text-muted-foreground mb-6">PDF, JPG, PNG (Max 10MB)</p>
                            <Input
                              type="file"
                              accept=".pdf,.jpg,.jpeg,.png"
                              className="cursor-pointer"
                              onChange={(e) => handleFileUpload(doc.type, e.target.files?.[0] || null)}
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