import { lazy, Suspense, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Welcome from "./pages/Welcome";
import NotFound from "./pages/NotFound";

const CreatorsHome = lazy(() => import("./pages/creators/CreatorsHome"));
const CreatorCampaigns = lazy(() => import("./pages/creators/CreatorCampaigns"));
const CreatorGrowth = lazy(() => import("./pages/creators/CreatorGrowth"));
const CreatorMediaKit = lazy(() => import("./pages/creators/CreatorMediaKit"));
const CreatorFaq = lazy(() => import("./pages/creators/CreatorFaq"));
const BrandsHome = lazy(() => import("./pages/brands/BrandsHome"));
const BrandLookup = lazy(() => import("./pages/brands/BrandLookup"));
const BrandDiscovery = lazy(() => import("./pages/brands/BrandDiscovery"));
const BrandSourcing = lazy(() => import("./pages/brands/BrandSourcing"));
const BrandCampaigns = lazy(() => import("./pages/brands/BrandCampaigns"));
const BrandPayments = lazy(() => import("./pages/brands/BrandPayments"));
const Agencies = lazy(() => import("./pages/brands/Agencies"));
const Pricing = lazy(() => import("./pages/brands/Pricing"));

const queryClient = new QueryClient();

/** New page starts at the top, unless the link points at a section. */
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => { if (!hash) window.scrollTo(0, 0); }, [pathname, hash]);
  return null;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={<div className="min-h-screen bg-[#09070d]" />}>
          <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/creators" element={<CreatorsHome />} />
            <Route path="/creators/campaigns" element={<CreatorCampaigns />} />
            <Route path="/creators/growth" element={<CreatorGrowth />} />
            <Route path="/creators/media-kit" element={<CreatorMediaKit />} />
            <Route path="/creators/faq" element={<CreatorFaq />} />
            <Route path="/brands" element={<BrandsHome />} />
            <Route path="/brands/creator-lookup" element={<BrandLookup />} />
            <Route path="/brands/discovery" element={<BrandDiscovery />} />
            <Route path="/brands/sourcing" element={<BrandSourcing />} />
            <Route path="/brands/campaigns" element={<BrandCampaigns />} />
            <Route path="/brands/payments" element={<BrandPayments />} />
            <Route path="/agencies" element={<Agencies />} />
            <Route path="/pricing" element={<Pricing />} />
            {/* Old addresses still work. */}
            <Route path="/influencer" element={<Navigate to="/creators" replace />} />
            <Route path="/agency" element={<Navigate to="/brands" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
