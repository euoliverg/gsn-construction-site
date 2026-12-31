import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ServiceSelectionProvider } from "./context/ServiceSelectionContext";
import { ChatProvider } from "./context/ChatContext";
import Layout from "./site/Layout";
import { HomePage, ServicesPage, ProjectsPage, AboutPage, ContactPage, PrivacyPage } from "./site/pages";

const ReviewsPage = lazy(() => import("./pages/ReviewsPage"));
const ServiceAreaPage = lazy(() => import("./pages/ServiceAreaPage"));
const fallback = <div className="min-h-[70vh] bg-white" />;

export default function App() {
  return (
    <BrowserRouter>
      <ServiceSelectionProvider>
        <ChatProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="services" element={<ServicesPage />} />
              <Route path="projects" element={<ProjectsPage />} />
              <Route path="our-work" element={<Navigate to="/projects" replace />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="privacy" element={<PrivacyPage />} />
              <Route path="reviews" element={<Suspense fallback={fallback}><ReviewsPage /></Suspense>} />
              <Route path="service-area" element={<Suspense fallback={fallback}><ServiceAreaPage /></Suspense>} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </ChatProvider>
      </ServiceSelectionProvider>
    </BrowserRouter>
  );
}
