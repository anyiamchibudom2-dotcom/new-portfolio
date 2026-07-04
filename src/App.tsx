import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { FlashBangProvider } from "./components/FlashBang";
import { NoiseOverlay } from "./components/NoiseOverlay";
import { CustomCursor } from "./components/CustomCursor";
import { Menu } from "./components/Menu";
import { TickerTape } from "./components/TickerTape";
import { Home } from "./pages/Home";
import { CaseStudies } from "./pages/CaseStudies";
import { VaultPage } from "./pages/VaultPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppShell() {
  return (
    <div className="min-h-screen bg-ink text-paper font-sans selection:bg-neon selection:text-black">
      <NoiseOverlay />
      <CustomCursor />
      <Menu />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/ui-gallery" element={<VaultPage category="ui" />} />
          <Route path="/branding" element={<VaultPage category="branding" />} />
          <Route path="/motion-graphics" element={<VaultPage category="motion" />} />
        </Routes>
      </main>

      <TickerTape />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <FlashBangProvider>
        <ScrollToTop />
        <AppShell />
      </FlashBangProvider>
    </BrowserRouter>
  );
}
