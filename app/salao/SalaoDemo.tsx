import { Bodoni_Moda, Inter } from "next/font/google";
import "./salao.css";
import { CartProvider } from "./context/CartContext";
import { BookingProvider } from "./context/BookingContext";
import { BookingModal } from "./components/booking/BookingModal";
import { CartDrawer } from "./components/cart/CartDrawer";
import { Effects } from "./components/ui/Effects";
import { Navbar } from "./components/layout/Navbar";
import { StageBackground } from "./components/layout/StageBackground";
import { Hero } from "./components/sections/Hero";
import { ServicesSection } from "./components/sections/ServicesSection";
import { ProfessionalsSection } from "./components/sections/ProfessionalsSection";
import { BoutiqueSection } from "./components/sections/BoutiqueSection";
import { SalonGallerySection } from "./components/sections/SalonGallerySection";
import { TestimonialsSection } from "./components/sections/TestimonialsSection";
import { CrivoClosing } from "./components/sections/CrivoClosing";
import { Footer } from "./components/sections/Footer";

const bodoni = Bodoni_Moda({ variable: "--font-bodoni", subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], display: "swap" });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

export default function SalaoDemo() {
  return (
    <div className={`salao-root ${bodoni.variable} ${inter.variable} min-h-screen font-sans`}>
      <Effects>
        <CartProvider>
          <BookingProvider>
            <main id="conteudo" tabIndex={-1} className="flex min-h-screen flex-col overflow-x-clip bg-ink">
              <Navbar />
              {/* hero + serviços compartilham o mesmo fundo (foto do salão que escurece) */}
              <div className="relative isolate overflow-hidden bg-ink">
                <StageBackground />
                <Hero />
                <ServicesSection />
              </div>
              <ProfessionalsSection />
              <BoutiqueSection />
              <SalonGallerySection />
              <TestimonialsSection />
              <CrivoClosing />
              <Footer />
            </main>
            {/* luz cinematográfica: vinheta e granulação de filme por cima da página */}
            <div aria-hidden="true" className="cine-vignette" />
            <div aria-hidden="true" className="cine-grain" />
            <BookingModal />
            <CartDrawer />
          </BookingProvider>
        </CartProvider>
      </Effects>
    </div>
  );
}
