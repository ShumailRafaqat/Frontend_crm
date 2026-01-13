// src/pages/employees/EmployeeList.tsx
import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Search,
  Users,
  Eye,
  Plus,
  Building2,
  Trash2,
  Edit, // ← Yeh import add kiya
} from "lucide-react";

import { MainLayout } from "@/components/layout/MainLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/components/ui/sonner";

const DEPARTMENTS = [
  "All Departments",
  "Human Resources",
  "IT",
  "Finance",
  "Operations",
  "QA",
  "Support",
  "Sales",
  "Marketing",
] as const;

export default function EmployeeList() {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState<string>("All Departments");

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const res = await axios.get('/employees');
        setEmployees(res.data);
      } catch (err) {
        toast.error('Failed to load employees');
      } finally {
        setLoading(false);
      }
    };
    fetchEmployees();
  }, []);

  const filteredEmployees = useMemo(() => {
    return employees.filter((emp) => {
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch =
        emp.fullName?.toLowerCase().includes(searchLower) ||
        emp.cnic?.includes(searchLower) ||
        emp.email?.toLowerCase().includes(searchLower) ||
        emp.designation?.toLowerCase().includes(searchLower);

      const matchesDepartment =
        departmentFilter === "All Departments" || emp.department === departmentFilter;

      return matchesSearch && matchesDepartment;
    });
  }, [employees, searchTerm, departmentFilter]);

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to delete ${name}? This action cannot be undone.`)) return;

    try {
      await axios.delete(`/employees/${id}`);
      setEmployees(employees.filter(emp => emp._id !== id));
      toast.success(`${name} deleted successfully`);
    } catch (err) {
      toast.error('Failed to delete employee');
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n: string) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <MainLayout>
      <div className="space-y-8 py-8">
        {/* Header */}
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
              <Users className="h-10 w-10 text-primary" />
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight">
                Employee Directory
              </h1>
              <p className="mt-2 text-lg text-muted-foreground">
                Manage your workforce • {employees.length} employee{employees.length !== 1 ? "s" : ""}
              </p>
            </div>
          </div>

          <Button size="lg" onClick={() => navigate("/dashboard/hr/employees/new")} className="shadow-lg">
            <Plus className="mr-2 h-5 w-5" />
            Add New Employee
          </Button>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by name, CNIC, email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 py-6 text-base"
            />
          </div>

          <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
            <SelectTrigger className="py-6 text-base">
              <SelectValue placeholder="All Departments" />
            </SelectTrigger>
            <SelectContent>
              {DEPARTMENTS.map((dept) => (
                <SelectItem key={dept} value={dept}>
                  <div className="flex items-center gap-2">
                    {dept !== "All Departments" && <Building2 className="h-4 w-4" />}
                    {dept}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
          <div className="border-b bg-muted/40 px-6 py-4">
            <h2 className="text-2xl font-semibold">
              All Employees ({filteredEmployees.length})
            </h2>
          </div>

          {loading ? (
            <div className="p-20 text-center">Loading employees...</div>
          ) : filteredEmployees.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <Users className="mb-6 h-20 w-20 text-muted-foreground/40" />
              <h3 className="text-xl font-medium text-muted-foreground">
                No employees found
              </h3>
              <p className="mt-3 max-w-md text-muted-foreground">
                {searchTerm || departmentFilter !== "All Departments"
                  ? "Try adjusting your filters."
                  : "Add your first employee to get started."}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead>Employee</TableHead>
                    <TableHead>CNIC</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Designation</TableHead>
                    <TableHead>Salary</TableHead>
                    <TableHead className="text-center">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredEmployees.map((emp) => (
                    <TableRow key={emp._id} className="hover:bg-muted/50">
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-4">
                          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-bold text-lg shadow-md">
                            {getInitials(emp.fullName)}
                          </div>
                          <div>
                            <p className="font-semibold">{emp.fullName}</p>
                            <p className="text-sm text-muted-foreground">{emp.contact}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <code className="bg-muted px-3 py-1 rounded text-sm">{emp.cnic}</code>
                      </TableCell>
                      <TableCell>{emp.email}</TableCell>
                      <TableCell>{emp.designation}</TableCell>
                      <TableCell>PKR {emp.monthlySalary}</TableCell>
                      <TableCell>
                        <div className="flex justify-center gap-3">
                          {/* View Button */}
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => navigate(`/dashboard/hr/employees/${emp._id}`)}
                            className="hover:bg-primary/10"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>

                          {/* Edit Button - New */}
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => navigate(`/dashboard/hr/employees/${emp._id}/edit`)}
                            className="hover:bg-blue-100 text-blue-600"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>

                          {/* Delete Button */}
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-destructive hover:bg-destructive/10"
                            onClick={() => handleDelete(emp._id, emp.fullName)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}