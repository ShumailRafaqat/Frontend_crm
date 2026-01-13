// src/App.tsx
import React from 'react';
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AuthProvider } from "@/context/AuthContext";
import { Toaster } from "@/components/ui/sonner";

import ProtectedRoute from "@/components/ProtectedRoute";

// Public Pages
import BusinessTypeSelection from "./pages/Onboarding/BusinessTypeSelection";
import LoginPage from "./pages/Onboarding/LoginPage";
import OTPVerificationPage from "./pages/Onboarding/OTPVerificationPage"; // ← NAYA IMPORT
import CampaignSelection from "./pages/CampaignSelection";
import ApplyForm from "./pages/ApplyForm";

// Dashboard & Core
import Index from "./pages/Index";

// Employee Management
import AddEmployee from "./pages/employees/AddEmployee";
import EmployeeList from "./pages/employees/EmployeeList";
import EmployeeDetails from "./pages/employees/EmployeeDetails";
import EditEmployee from "./pages/employees/EditEmployee";

// Recruitment
import RecruitmentDashboard from "./pages/recruitment/RecruitmentDashboard";
import CreateJobPost from "./pages/recruitment/CreateJobPost";
import ApplicantsList from "./pages/recruitment/ApplicantsList";

// Campaigns
import CampaignList from "./pages/campaigns/CampaignList";
import CampaignForm from "./pages/campaigns/CampaignForm";
import CampaignDetails from "./pages/campaigns/CampaignDetails";

// User Account
import Profile from "./pages/user/Profile";
import ChangePassword from "./pages/user/ChangePassword";

// Shipment Module
import ShipmentDashboard from "./pages/shipment/ShipmentDashboard";
import AllShipments from "./pages/shipment/AllShipments";
import Reports from "./pages/shipment/Reports";

// 404 Page
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />

        <BrowserRouter>
          <Routes>
            {/* ==================== PUBLIC ROUTES ==================== */}
            <Route path="/" element={<BusinessTypeSelection />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/otp-verification" element={<OTPVerificationPage />} /> {/* ← NAYA ROUTE ADD KIYA */}
            <Route path="/campaign-selection" element={<CampaignSelection />} />
            <Route path="/apply/:jobId" element={<ApplyForm />} />

            {/* ==================== PROTECTED ROUTES ==================== */}
            <Route element={<ProtectedRoute />}>
              {/* Main Dashboard */}
              <Route path="/dashboard" element={<Index />} />

              {/* Campaign Management */}
              <Route path="/campaigns">
                <Route index element={<CampaignList />} />
                <Route path="new" element={<CampaignForm />} />
                <Route path=":id" element={<CampaignDetails />} />
                <Route path=":id/edit" element={<CampaignForm />} />
              </Route>

              {/* HR Section - Only Admin & HR */}
              <Route element={<ProtectedRoute allowedRoles={['admin', 'hr']} />}>
                <Route path="/dashboard/hr/employees">
                  <Route index element={<EmployeeList />} />
                  <Route path="new" element={<AddEmployee />} />
                  <Route path=":id" element={<EmployeeDetails />} />
                  <Route path=":id/edit" element={<EditEmployee />} />
                </Route>

                <Route path="/dashboard/hr/recruitment">
                  <Route index element={<RecruitmentDashboard />} />
                  <Route path="create-job" element={<CreateJobPost />} />
                  <Route path="applications" element={<ApplicantsList />} />
                  <Route path="applications/:jobId" element={<ApplicantsList />} />
                </Route>
              </Route>

              {/* Shipment Section - Only Shipment Role */}
              <Route element={<ProtectedRoute allowedRoles={['shipment']} />}>
                <Route path="/dashboard/shipment" element={<ShipmentDashboard />} />
                <Route path="/dashboard/shipment/all" element={<AllShipments />} />
                <Route path="/dashboard/shipment/reports" element={<Reports />} />
              </Route>

              {/* User Account Section */}
              <Route path="/dashboard/user">
                <Route path="profile" element={<Profile />} />
                <Route path="change-password" element={<ChangePassword />} />
              </Route>
            </Route>

            {/* ==================== 404 Not Found ==================== */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;