import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { RoleProvider } from '@/context/RoleContext';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { MainLayout } from '@/components/layout/MainLayout';
import Index from './pages/Index';
import NotFound from './pages/NotFound';
import Login from './pages/Login';

// Dashboard pages
import TalentDashboard from './pages/talent/TalentDashboard';
import ClientDashboard from './pages/client/ClientDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';

// Talent pages
import TalentAvailability from './pages/talent/TalentAvailability';
import TalentTimeTracking from './pages/talent/TalentTimeTracking';
import TalentTasks from './pages/talent/TalentTasks';

// Client pages
import ClientTalents from './pages/client/ClientTalents';
import ClientProjects from './pages/client/ClientProjects';
import ClientTaskBoard from './pages/client/ClientTaskBoard';
import ClientOnboarding from './pages/client/ClientOnboarding';

// Admin pages
import AdminInvoices from './pages/admin/AdminInvoices';
import AdminOCR from './pages/admin/AdminOCR';
import AdminManagement from './pages/admin/AdminManagement';
import AdminDocuments from './pages/admin/AdminDocuments';

// Shared pages
import Messages from './pages/shared/Messages';

// Placeholder pages for settings
const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
    <h1 className="text-2xl font-bold mb-2">{title}</h1>
    <p className="text-muted-foreground">This page is coming soon.</p>
  </div>
);

// Protected Route Component
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
};

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <RoleProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              {/* Public routes */}
              <Route path="/login" element={<Login />} />
              
              {/* Root redirect */}
              <Route path="/" element={<Index />} />

              {/* Protected routes with main layout */}
              <Route element={
                <ProtectedRoute>
                  <MainLayout />
                </ProtectedRoute>
              }>
                {/* Talent routes */}
                <Route path="/talent" element={<TalentDashboard />} />
                <Route path="/talent/availability" element={<TalentAvailability />} />
                <Route path="/talent/time-tracking" element={<TalentTimeTracking />} />
                <Route path="/talent/tasks" element={<TalentTasks />} />
                <Route path="/talent/invoices" element={<TalentTimeTracking />} />
                <Route path="/talent/messages" element={<Messages userRole="talent" />} />
                <Route path="/talent/settings" element={<PlaceholderPage title="Talent Settings" />} />

                {/* Client routes */}
                <Route path="/client" element={<ClientDashboard />} />
                <Route path="/client/talents" element={<ClientTalents />} />
                <Route path="/client/projects" element={<ClientProjects />} />
                <Route path="/client/tasks" element={<ClientTaskBoard />} />
                <Route path="/client/onboarding" element={<ClientOnboarding />} />
                <Route path="/client/messages" element={<Messages userRole="client" />} />
                <Route path="/client/settings" element={<PlaceholderPage title="Client Settings" />} />

                {/* Admin routes */}
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/invoices" element={<AdminInvoices />} />
                <Route path="/admin/ocr" element={<AdminOCR />} />
                <Route path="/admin/clients" element={<AdminManagement />} />
                <Route path="/admin/talents" element={<AdminManagement />} />
                <Route path="/admin/documents" element={<AdminDocuments />} />
                <Route path="/admin/settings" element={<PlaceholderPage title="Admin Settings" />} />
              </Route>

              {/* Catch-all */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </RoleProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
