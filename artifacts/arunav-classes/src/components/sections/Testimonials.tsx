import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      name: "Diya Avare",
      score: "96.60%",
      grade: "10th Std",
      quote: "The teachers at Arunav Classes gave me the confidence I needed. Their structured approach and regular tests helped me score beyond what I thought possible."
    },
    {
      name: "Rohan Patil",
      score: "94.80%",
      grade: "12th Std",
      quote: "Arunav Classes changed my approach to studying. The dedicated subject staff and monthly progress reports kept me focused and on track all year."
    },
    {
      name: "Priya Shinde",
      score: "97.20%",
      grade: "10th Std",
      quote: "The personal attention I received here made all the difference. My teachers knew exactly where I struggled and helped me overcome every challenge."
    },
    {
      name: "Omkar Deshmukh",
      score: "93 Percentile",
      grade: "MHT CET",
      quote: "Arunav Classes gave me the edge I needed for MHT CET. The mock tests, expert faculty, and focused strategy sessions made all the difference in cracking the exam."
    }
  ];

  return (
    <section id="feedback" className="py-20 bg-secondary/30 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute -top-64 -right-64 w-[500px] h-[500px] rounded-full bg-secondary/50 blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute -bottom-64 -left-64 w-[500px] h-[500px] rounded-full bg-primary/5 blur-3xl opacity-50 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Hear From Our Students
          </motion.h2>
          <motion.p
            className="text-lg text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Consistent results year after year. Read what our top performers have to say about their journey.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl p-7 border border-border/50 shadow-sm relative flex flex-col"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
            >
              <Quote className="w-9 h-9 text-secondary mb-5 shrink-0" />

              <p className="text-foreground/80 italic leading-relaxed mb-8 flex-grow text-sm">
                "{t.quote}"
              </p>

              <div className="pt-5 border-t border-border flex items-center justify-between gap-2">
                <div>
                  <h4 className="font-serif font-bold text-foreground">{t.name}</h4>
                  <p className="text-xs text-muted-foreground font-medium mt-0.5">{t.grade}</p>
                </div>
                <div className="bg-primary/5 px-2.5 py-1.5 rounded-lg border border-primary/10 shrink-0">
                  <span className="font-bold text-primary text-sm">{t.score}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
