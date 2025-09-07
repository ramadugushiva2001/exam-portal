
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DashboardLayout } from "./components/layout/DashboardLayout";
import { ProtectedRoute } from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CollegeManagement from "./pages/CollegeManagement";
import AITestRequests from "./pages/AITestRequests";
import ExamManagement from "./pages/ExamManagement";
import CourseManagement from "./pages/CourseManagement";
import Notifications from "./pages/Notifications";
import AuditLogs from "./pages/AuditLogs";
import FileManager from "./pages/FileManager";
import FolderNavigator from "./pages/FolderNavigator";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={
            <ProtectedRoute>
              <DashboardLayout>
                <Dashboard />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/colleges" element={
            <ProtectedRoute>
              <DashboardLayout>
                <CollegeManagement />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/ai-requests" element={
            <ProtectedRoute>
              <DashboardLayout>
                <AITestRequests />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/exams" element={
            <ProtectedRoute>
              <DashboardLayout>
                <ExamManagement />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/courses" element={
            <ProtectedRoute>
              <DashboardLayout>
                <CourseManagement />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/notifications" element={
            <ProtectedRoute>
              <DashboardLayout>
                <Notifications />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/audit" element={
            <ProtectedRoute>
              <DashboardLayout>
                <AuditLogs />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/files" element={
            <ProtectedRoute>
              <DashboardLayout>
                <FileManager />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/folder/:folderType" element={
            <ProtectedRoute>
              <DashboardLayout>
                <FolderNavigator />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/settings" element={
            <ProtectedRoute>
              <DashboardLayout>
                <Settings />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
