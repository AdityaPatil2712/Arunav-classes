import { motion } from "framer-motion";

export function VivekanandaQuote() {
  return (
    <section className="py-16 bg-primary relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full border border-primary-foreground/10 pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full border border-primary-foreground/10 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Decorative quote marks */}
          <span className="block text-6xl font-serif text-primary-foreground/20 leading-none mb-2 select-none">"</span>

          <p className="text-2xl md:text-3xl lg:text-4xl font-serif italic text-primary-foreground leading-snug mb-6">
            All power is within you; you can do anything and everything.
          </p>

          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-primary-foreground/30" />
            <p className="text-sm font-medium tracking-widest uppercase text-primary-foreground/60">
              Swami Vivekananda
            </p>
            <div className="h-px w-12 bg-primary-foreground/30" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
