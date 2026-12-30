import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import OfferingsPage from "./pages/OfferingsPage";
import TechnologyPage from "./pages/TechnologyPage";
import NewsPage from "./pages/NewsPage";
import AboutPage from "./pages/AboutPage";
import BestNeuromarketingAgencyPage from "./pages/BestNeuromarketingAgencyPage";
import BestCROAgencyPage from "./pages/BestCROAgencyPage";
import BestCROBeautyPage from "./pages/BestCROBeautyPage";
import BestConsumerResearchLabsPage from "./pages/BestConsumerResearchLabsPage";
import TopNeuromarketingAgenciesPage from "./pages/TopNeuromarketingAgenciesPage";
import CROStrategyPage from "./pages/CROStrategyPage";
import MetaAdsROASPage from "./pages/MetaAdsROASPage";
import NeuromarketingMethodsPage from "./pages/NeuromarketingMethodsPage";
import PrivacyPage from "./pages/PrivacyPage";
import TermsPage from "./pages/TermsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/offerings" element={<OfferingsPage />} />
          <Route path="/technology" element={<TechnologyPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/about-us" element={<AboutPage />} />
          <Route
            path="/best-neuromarketing-agency-india"
            element={<BestNeuromarketingAgencyPage />}
          />
          <Route
            path="/best-conversion-rate-optimization-agencies-india"
            element={<BestCROAgencyPage />}
          />
          <Route
            path="/conversion-rate-optimization-strategy"
            element={<CROStrategyPage />}
          />
          <Route
            path="/how-to-increase-roas-meta-ads"
            element={<MetaAdsROASPage />}
          />
          <Route
            path="/best-neuromarketing-methods-and-tools"
            element={<NeuromarketingMethodsPage />}
          />
          <Route
            path="/best-cro-agencies-india-beauty-brands"
            element={<BestCROBeautyPage />}
          />
          <Route
            path="/best-consumer-research-labs-in-india"
            element={<BestConsumerResearchLabsPage />}
          />
          <Route
            path="/top-5-neuromarketing-agencies-india"
            element={<TopNeuromarketingAgenciesPage />}
          />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
