import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { LanguageProvider } from "./context/LanguageContext";
import PasswordGate from "./components/PasswordGate";
import Index from "./pages/Index";
import DemosHub from "./pages/DemosHub";
import RadarLanding from "./pages/RadarLanding";
import TrustLanding from "./pages/TrustLanding";
import PulseLanding from "./pages/PulseLanding";
import NotFound from "./pages/NotFound";
import { useState } from "react";

function App() {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <LanguageProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route
                  path="/demos"
                  element={
                    <PasswordGate variant="demos">
                      <DemosHub />
                    </PasswordGate>
                  }
                />
                <Route
                  path="/radar"
                  element={
                    <PasswordGate variant="radar">
                      <RadarLanding />
                    </PasswordGate>
                  }
                />
                <Route
                  path="/trust"
                  element={
                    <PasswordGate variant="trust">
                      <TrustLanding />
                    </PasswordGate>
                  }
                />
                <Route
                  path="/pulse"
                  element={
                    <PasswordGate variant="pulse">
                      <PulseLanding />
                    </PasswordGate>
                  }
                />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
