import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Placeholder from "./pages/Placeholder";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/kuota" element={<Placeholder title="Kuota & Jadwal Tayang" />} />
          <Route path="/pemesanan" element={<Placeholder title="Pemesanan Tiket" />} />
          <Route path="/riwayat" element={<Placeholder title="Riwayat Pemesanan" />} />
          <Route path="/profil" element={<Placeholder title="Profil Pengguna" />} />
          <Route path="/setting" element={<Placeholder title="Pengaturan" />} />
          <Route path="/booking" element={<Placeholder title="Booking Tiket" />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
