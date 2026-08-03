import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Hero() {
  const scrollTo = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden bg-background">
      {/* Background architectural/geometric elements to convey structure */}
      <div className="absolute inset-0 z-0 opacity-30 pointer-events-none" aria-hidden="true">
        <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full border border-primary/10" />
        <div className="absolute top-48 -left-24 w-64 h-64 rounded-full border border-primary/10" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4 mb-8"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-secondary/50 text-secondary-foreground text-sm font-medium tracking-wide">
              A Tradition of Excellence
            </span>

            {/* Quick-trust indicators */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <div className="flex items-center gap-1.5 bg-white border border-border rounded-full px-4 py-1.5 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                <span className="text-xs font-medium text-foreground/70">Nashik, Maharashtra</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white border border-border rounded-full px-4 py-1.5 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                <span className="text-xs font-medium text-foreground/70">5th – 12th Std &amp; MHT CET</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white border border-border rounded-full px-4 py-1.5 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                <span className="text-xs font-medium text-foreground/70">Board Toppers Every Year</span>
              </div>
            </div>
          </motion.div>

          <motion.h1 
            className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-primary leading-tight mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Academic Excellence.<br className="hidden md:block" />
            <span className="text-foreground">Personal Attention.</span><br className="hidden md:block" />
            Student Achievement.
          </motion.h1>

          <motion.p 
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Guiding students from 5th to 12th standard towards exceptional board exam results in a disciplined and encouraging environment.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Button size="lg" onClick={() => scrollTo("#courses")} className="w-full sm:w-auto text-base px-8">
              Explore Courses
            </Button>
            <Button size="lg" variant="outline" onClick={() => scrollTo("#contact")} className="w-full sm:w-auto text-base px-8 bg-transparent border-primary/20 text-primary hover:bg-primary/5">
              Contact Us
            </Button>
          </motion.div>

          {/* Key Stat */}
          <motion.div 
            className="inline-flex flex-col items-center p-6 bg-white rounded-2xl shadow-sm border border-border"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <span className="text-4xl md:text-5xl font-serif font-bold text-primary mb-1">
              3000+
            </span>
            <span className="text-sm md:text-base font-medium text-muted-foreground uppercase tracking-wider">
              Students Mentored
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
