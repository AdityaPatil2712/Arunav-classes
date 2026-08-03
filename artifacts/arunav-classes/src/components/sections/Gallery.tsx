import { useState } from "react";
import { motion } from "framer-motion";

const GalleryImage = ({ src, caption }: { src: string; caption: string }) => {
  const [error, setError] = useState(false);

  return (
    <div className="group flex flex-col gap-3">
      <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-muted border border-border/50">
        {!error ? (
          <img
            src={src}
            alt={caption}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            onError={() => setError(true)}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/20 flex items-center justify-center p-6 text-center">
            <div className="space-y-2 text-primary/40">
              <div className="w-12 h-12 border-2 border-dashed border-primary/30 rounded-lg mx-auto flex items-center justify-center">
                <span className="text-xs font-semibold uppercase tracking-widest text-primary/30">IMG</span>
              </div>
              <p className="text-sm font-medium text-primary/60">Upload {src} to display</p>
            </div>
          </div>
        )}
      </div>
      <h3 className="text-lg font-serif font-semibold text-foreground px-1">{caption}</h3>
    </div>
  );
};

export function Gallery() {
  const images = [
    { src: "/gallery-1.jpg", caption: "Classroom" },
    { src: "/gallery-2.jpg", caption: "Bright Students" },
    { src: "/gallery-3.jpg", caption: "Awards" },
    { src: "/gallery-4.jpg", caption: "Mentorship & Career Guidance" },
  ];

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <motion.h2 
              className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Campus Gallery
            </motion.h2>
            <motion.p 
              className="text-lg text-muted-foreground"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Take a look inside our focused environment where students build the foundation for their future.
            </motion.p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-8 lg:gap-12">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <GalleryImage src={img.src} caption={img.caption} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
