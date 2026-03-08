import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Screener from "./pages/Screener";
import DailyJones from "./pages/DailyJones";
import RFactor from "./pages/RFactor";
import SectorialFlow from "./pages/SectorialFlow";
import Historify from "./pages/Historify";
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
          <Route path="/screener" element={<Screener />} />
          <Route path="/daily-jones" element={<DailyJones />} />
          <Route path="/r-factor" element={<RFactor />} />
          <Route path="/sectorial-flow" element={<SectorialFlow />} />
          <Route path="/historify" element={<Historify />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
