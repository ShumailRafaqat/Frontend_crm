// src/types/bpo.ts
export type CampaignStatus = 'active' | 'upcoming' | 'on-hold' | 'completed';
export type CampaignType = 'call' | 'sales' | 'support' | 'chat' | 'email';
export type ShiftType = 'day' | 'night' | 'custom';
export type Country = 'US' | 'UK' | 'AU' | 'Other';
export type LeaveStatus = 'pending' | 'approved' | 'rejected';
export type LeaveType = 'sick' | 'casual' | 'annual' | 'emergency' | 'unpaid';

export interface Campaign {
  id: string;
  name: string;
  clientName: string;
  country: Country;
  type: CampaignType;
  shiftType: ShiftType;
  customShiftStart?: string;
  customShiftEnd?: string;
  requiredAgents: number;
  startDate: string;
  endDate: string;
  targetKPIs: string;
  incentiveStructure?: string;
  status: CampaignStatus;
  assignedAgents: number;
  createdAt: string;
}

export interface Employee {
  id: string;
  fullName: string;
  cnic: string;
  contact: string;
  email: string;
  address: string;
  employeeId: string;
  designation: string;
  joiningDate: string;
  monthlySalary: number;
  assignedCampaignId: string | null;
  supervisorId: string | null;
  status: 'active' | 'inactive' | 'on-leave';
  documents: EmployeeDocument[];
  createdAt: string;
}

export interface EmployeeDocument {
  id: string;
  type: 'cnic-front' | 'cnic-back' | 'offer-letter' | 'contract' | 'salary-slip';
  fileName: string;
  uploadedAt: string;
  url: string;
}

export interface Attendance {
  id: string;
  employeeId: string;
  campaignId: string;
  date: string;
  checkIn: string | null;
  checkOut: string | null;
  status: 'present' | 'absent' | 'late' | 'half-day' | 'leave';
  workHours: number;
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  leaveType: LeaveType;
  fromDate: string;
  toDate: string;
  reason: string;
  attachment?: string;
  status: LeaveStatus;
  approvedBy?: string;
  comment?: string;
  createdAt: string;
}

export interface Performance {
  id: string;
  employeeId: string;
  campaignId: string;
  period: string;
  attendancePercentage: number;
  callsHandled: number;
  targetAchieved: number;
  conversionRate: number;
  qualityScore: number;
}

export interface Payroll {
  id: string;
  employeeId: string;
  campaignId: string;
  month: string;
  basicSalary: number;
  attendanceDays: number;
  incentives: number;
  deductions: number;
  netSalary: number;
  status: 'pending' | 'paid';
  paidDate?: string;
}
