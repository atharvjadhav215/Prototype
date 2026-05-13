import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./contexts/AuthContext.jsx";
import { LanguageProvider } from "./contexts/LanguageContext.jsx";
import { NotificationProvider } from "./contexts/NotificationContext.jsx";
import AppLayout from "./AppLayout/applayout.jsx";

import Auth from "./pages/Auth.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import EditProfile from "./pages/EditProfile.jsx";
import ChatbotPage from "./pages/ChatbotPage.jsx";
import CropAnalysisPage from "./pages/CropAnalysisPage.jsx";
import GovSchemesPage from "./pages/GovSchemesPage.jsx";
import SchemeDetailPage from "./pages/SchemeDetailPage.jsx";
import ExpertHelpPage from "./pages/ExpertHelpPage.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import CommunityPage from "./pages/CommunityPage.jsx";
import RequestCommunity from "./pages/RequestCommunity.jsx";
import MarketPricesPage from "./pages/MarketPricesPage.jsx";
import MarketplacePage from "./pages/MarketplacePage.jsx";
import CreateListingPage from "./pages/CreateListingPage.jsx";
import ClimateChangePage from "./pages/ClimateChangePage.jsx";

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <NotificationProvider>
          <Routes>
            {/* Public Auth Page */}
            <Route path="/" element={<Auth />} />

            {/* Layout wrapper for all pages */}
            <Route element={<AppLayout />}>
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="communities" element={<CommunityPage />} />
              <Route path="communities/request" element={<RequestCommunity />} />
              <Route path="admin" element={<AdminDashboard />} />
              <Route path="profile" element={<ProfilePage />} />
              <Route path="profile/edit" element={<EditProfile />} />
              <Route path="chatbot" element={<ChatbotPage />} />
              <Route path="crop-analysis" element={<CropAnalysisPage />} />
              <Route path="expert-help" element={<ExpertHelpPage />} />
              <Route path="market-prices" element={<MarketPricesPage />} />
              <Route path="marketplace" element={<MarketplacePage />} />
              <Route path="create-listing" element={<CreateListingPage />} />
              <Route path="gov-schemes" element={<GovSchemesPage />} />
              <Route path="gov-schemes/:id" element={<SchemeDetailPage />} />
              <Route path="climate-change" element={<ClimateChangePage />} />
            </Route>

            {/* Default redirect */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>

          <Toaster position="top-right" reverseOrder={false} />
        </NotificationProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}
