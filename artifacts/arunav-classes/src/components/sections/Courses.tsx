import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export function Courses() {
  const courses = [
    {
      title: "Foundation Board",
      subtitle: "(5th to 10th Standard)",
      description: "Building a strong academic base with conceptual clarity and regular assessment.",
      features: [
        "Weekly Tests",
        "Special Batches",
        "Personal Attention",
        "Dedicated Staff for Each Subject",
        "Monthly Progress Report"
      ]
    },
    {
      title: "Integrated 11th & 12th",
      subtitle: "Board Preparation",
      description: "Comprehensive coaching designed for stellar board results and future success.",
      features: [
        "Weekly Tests",
        "Special Batches",
        "Personal Attention",
        "Dedicated Staff for Each Subject",
        "Monthly Progress Report",
        "Career Guidance Seminars"
      ]
    },
    {
      title: "MHT CET Batch",
      subtitle: "Engineering & Pharmacy Entrance",
      description: "Focused preparation for MHT CET with intensive problem-solving and exam strategy.",
      features: [
        "Physics, Chemistry & Maths",
        "Mock Tests & Previous Papers",
        "Concept-to-Application Training",
        "Dedicated Expert Faculty",
        "Performance Tracking",
        "Exam Strategy Sessions"
      ]
    }
  ];

  return (
    <section id="courses" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Structured For Success
          </motion.h2>
          <motion.p
            className="text-lg text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Our batches are designed with academic rigor, ensuring every student gets the attention they need to perform at their highest potential.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              className="bg-background rounded-2xl p-8 border-2 border-border shadow-sm relative overflow-hidden flex flex-col cursor-pointer transition-all duration-300 hover:border-primary hover:shadow-[0_0_24px_rgba(30,58,95,0.18)] hover:-translate-y-1"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-primary" />

              <div className="mb-6 mt-2">
                <h3 className="text-2xl font-serif font-bold text-foreground mb-1">{course.title}</h3>
                <p className="text-primary font-medium">{course.subtitle}</p>
                <p className="text-muted-foreground mt-4 text-sm leading-relaxed">{course.description}</p>
              </div>

              <div className="h-px w-full bg-border mb-6" />

              <ul className="space-y-4 flex-grow">
                {course.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-foreground/80 font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
