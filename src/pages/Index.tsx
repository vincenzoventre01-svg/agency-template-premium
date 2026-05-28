import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Results } from "@/components/Results";
import { Procedures } from "@/components/Procedures";
import { Differentials } from "@/components/Differentials";
import { Testimonials } from "@/components/Testimonials";
import { Authority } from "@/components/Authority";
import { Location } from "@/components/Location";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { PromoPopup } from "@/components/PromoPopup";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main>
      <Hero />
      <Results />
      <Procedures />
      <Differentials />
      <Authority />
      <Testimonials />
      <Location />
      <FAQ />
    </main>
    <Footer />
    <WhatsAppFloat />
    <PromoPopup />
  </div>
);

export default Index;
