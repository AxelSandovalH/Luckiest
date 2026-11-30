import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Trust from "@/components/Trust";
import Services from "@/components/Services";
import Boat from "@/components/Boat";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { BookingProvider } from "@/components/booking/BookingContext";

export default function Home() {
  return (
    <BookingProvider>
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex-1">
          <Hero />
          <Trust />
          <Services />
          <Boat />
          <Gallery />
          <Contact />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </BookingProvider>
  );
}
