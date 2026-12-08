import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';

// Lazy-loaded Master Templates (Zero upfront bundle bloat)
const HomePage = lazy(() => import('./pages/HomePage'));
const ServicesHubPage = lazy(() => import('./pages/ServicesHubPage'));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'));
const IndustryHubPage = lazy(() => import('./pages/IndustryHubPage'));
const MarketNichePage = lazy(() => import('./pages/MarketNichePage'));
const BlogHubPage = lazy(() => import('./pages/BlogHubPage'));
const RealEstateChecklistPage = lazy(() => import('./pages/RealEstateChecklistPage'));
const LawFirmGuidePage = lazy(() => import('./pages/LawFirmGuidePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const CaseStudiesPage = lazy(() => import('./pages/CaseStudiesPage'));

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border-2 border-brand-teal border-t-transparent animate-spin" />
    </div>
  );
}

export default function App() {
  return (
    <MainLayout>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* 01: Home */}
          <Route path="/" element={<HomePage />} />

          {/* 02 - 08: Services Hub & 6 Service Pages */}
          <Route path="/services/" element={<ServicesHubPage />} />
          <Route path="/services/:slug/" element={<ServiceDetailPage />} />

          {/* 09 - 10: Industry Hubs */}
          <Route path="/industries/:industrySlug/" element={<IndustryHubPage />} />

          {/* 11 - 23: International Market Pages */}
          <Route path="/:countrySlug/:pageSlug/" element={<MarketNichePage />} />

          {/* 24, 25, 29: Resources & Blog */}
          <Route path="/blog/" element={<BlogHubPage />} />
          <Route path="/blog/real-estate-seo-checklist/" element={<RealEstateChecklistPage />} />
          <Route path="/blog/law-firm-seo-guide/" element={<LawFirmGuidePage />} />

          {/* 26 - 28: Company Pages */}
          <Route path="/about/" element={<AboutPage />} />
          <Route path="/contact/" element={<ContactPage />} />
          <Route path="/case-studies/" element={<CaseStudiesPage />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </MainLayout>
  );
}