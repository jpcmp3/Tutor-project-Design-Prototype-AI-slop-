import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/lib/auth-context";
import { CookieConsent } from "@/components/CookieConsent";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ManageClasses from "./pages/ManageClasses";
import BookClass from "./pages/BookClass";
import ClassHistory from "./pages/ClassHistory";
import Students from "./pages/Students";
import VideoRoom from "./pages/VideoRoom";
import Notifications from "./pages/Notifications";
import Settings from "./pages/Settings";
import Payments from "./pages/Payments";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import RefundPolicy from "./pages/RefundPolicy";
import InviteFriend from "./pages/InviteFriend";
import Availability from "./pages/Availability";
import BalanceLog from "./pages/BalanceLog";
import ContactTeacher from "./pages/ContactTeacher";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

const TeacherRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, isTeacher } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (!isTeacher) return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
};

const AppRoutes = () => {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to="/dashboard" replace /> : <Landing />} />
      <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <Login />} />
      <Route path="/register" element={user ? <Navigate to="/dashboard" replace /> : <Register />} />
      <Route path="/privacy" element={<PrivacyPolicy />} />
      <Route path="/refunds" element={<RefundPolicy />} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/classes" element={<TeacherRoute><ManageClasses /></TeacherRoute>} />
      <Route path="/book" element={<ProtectedRoute><BookClass /></ProtectedRoute>} />
      <Route path="/history" element={<ProtectedRoute><ClassHistory /></ProtectedRoute>} />
      <Route path="/students" element={<TeacherRoute><Students /></TeacherRoute>} />
      <Route path="/availability" element={<TeacherRoute><Availability /></TeacherRoute>} />
      <Route path="/balance-log" element={<TeacherRoute><BalanceLog /></TeacherRoute>} />
      <Route path="/contact" element={<ProtectedRoute><ContactTeacher /></ProtectedRoute>} />
      <Route path="/video" element={<ProtectedRoute><VideoRoom /></ProtectedRoute>} />
      <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
      <Route path="/payments" element={<ProtectedRoute><Payments /></ProtectedRoute>} />
      <Route path="/invite" element={<ProtectedRoute><InviteFriend /></ProtectedRoute>} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <BrowserRouter>
          <AppRoutes />
          <CookieConsent />
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
