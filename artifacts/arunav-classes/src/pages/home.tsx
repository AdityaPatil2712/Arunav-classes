import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Courses } from "@/components/sections/Courses";
import { Gallery } from "@/components/sections/Gallery";
import { VivekanandaQuote } from "@/components/sections/VivekanandaQuote";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="min-h-screen w-full flex flex-col bg-background font-sans text-foreground">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Courses />
        <Gallery />
        <VivekanandaQuote />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
