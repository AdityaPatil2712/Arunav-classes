import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MessageCircle, Send, PhoneCall, MapPin, Mail, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormValues = z.infer<typeof formSchema>;

const _wc = ["85307", "45215"].join("");

const WEB3FORMS_ACCESS_KEY = "46be18b4-3cda-46d1-a1e6-5f1c661d15e3";

export function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormValues>({
    resolver: zodResolver(formSchema)
  });

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: "New Enquiry from Arunav Classes Website",
          from_name: "Arunav Classes Website",
          name: data.name,
          email: data.email,
          phone: data.phone,
          message: data.message,
        }),
      });

      const result = await response.json() as { success?: boolean; message?: string };

      if (result.success) {
        toast({
          title: "Message Sent!",
          description: "We will get back to you shortly.",
        });
        reset();
      } else {
        throw new Error(result.message || "Submission failed");
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unknown error";
      toast({
        title: "Submission Failed",
        description: msg || "There was a problem sending your message. Please try WhatsApp instead.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-2">Get in Touch</h2>
              <p className="text-muted-foreground mb-8">
                Fill out the form below and our team will contact you to discuss your child's academic future.
              </p>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1.5">Full Name</label>
                  <input
                    {...register("name")}
                    id="name"
                    type="text"
                    className="w-full h-11 px-4 rounded-md border border-input bg-transparent text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-transparent placeholder:text-muted-foreground"
                    placeholder="Enter your name"
                  />
                  {errors.name && <p className="text-xs text-destructive mt-1.5">{errors.name.message}</p>}
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">Email Address</label>
                    <input
                      {...register("email")}
                      id="email"
                      type="email"
                      className="w-full h-11 px-4 rounded-md border border-input bg-transparent text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-transparent placeholder:text-muted-foreground"
                      placeholder="Enter your email"
                    />
                    {errors.email && <p className="text-xs text-destructive mt-1.5">{errors.email.message}</p>}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-1.5">Phone Number</label>
                    <input
                      {...register("phone")}
                      id="phone"
                      type="tel"
                      className="w-full h-11 px-4 rounded-md border border-input bg-transparent text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-transparent placeholder:text-muted-foreground"
                      placeholder="Enter mobile number"
                    />
                    {errors.phone && <p className="text-xs text-destructive mt-1.5">{errors.phone.message}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1.5">Message</label>
                  <textarea
                    {...register("message")}
                    id="message"
                    rows={4}
                    className="w-full p-4 rounded-md border border-input bg-transparent text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-transparent placeholder:text-muted-foreground resize-none"
                    placeholder="How can we help you?"
                  />
                  {errors.message && <p className="text-xs text-destructive mt-1.5">{errors.message.message}</p>}
                </div>

                <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </motion.div>

            <motion.div
              className="flex flex-col justify-center"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-primary text-primary-foreground p-8 md:p-10 rounded-2xl shadow-lg">
                <h3 className="text-2xl font-serif font-bold mb-6">Contact Information</h3>

                <div className="space-y-6 mb-10">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-primary-foreground/70 shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-lg mb-1">Campus Address</h4>
                      <p className="text-primary-foreground/80 text-sm leading-relaxed">
                        1st Floor, Om Sai Sakshi Bunglow,<br />
                        Near Rohini Saree Center,<br />
                        Gunjal Baba Nagar, Hirawadi,<br />
                        Nashik, Maharashtra 422003
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <PhoneCall className="w-6 h-6 text-primary-foreground/70 shrink-0" />
                    <div>
                      <h4 className="font-semibold text-lg mb-1">Phone</h4>
                      <p className="text-primary-foreground/80 text-sm">
                        +91 79721 78566
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <Mail className="w-6 h-6 text-primary-foreground/70 shrink-0" />
                    <div>
                      <h4 className="font-semibold text-lg mb-1">Email</h4>
                      <p className="text-primary-foreground/80 text-sm">
                        info@arunavclasses.com
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-primary-foreground/20">
                  <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-primary-foreground/80">
                    Prefer immediate assistance?
                  </h4>
                  
                    href={`https://wa.me/91${_wc}?text=Hi%2C%20I%27m%20interested%20in%20Arunav%20Classes`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full h-12 px-6 rounded-md font-medium bg-[#25D366] text-white hover:bg-[#20bd5a] transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-primary gap-2"
                  >
                    <MessageCircle className="w-5 h-5 fill-current" />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
EOFcat > artifacts/arunav-classes/src/components/sections/Contact.tsx << 'EOF'
import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MessageCircle, Send, PhoneCall, MapPin, Mail, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormValues = z.infer<typeof formSchema>;

const _wc = ["85307", "45215"].join("");

const WEB3FORMS_ACCESS_KEY = "46be18b4-3cda-46d1-a1e6-5f1c661d15e3";

export function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormValues>({
    resolver: zodResolver(formSchema)
  });

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: "New Enquiry from Arunav Classes Website",
          from_name: "Arunav Classes Website",
          name: data.name,
          email: data.email,
          phone: data.phone,
          message: data.message,
        }),
      });

      const result = await response.json() as { success?: boolean; message?: string };

      if (result.success) {
        toast({
          title: "Message Sent!",
          description: "We will get back to you shortly.",
        });
        reset();
      } else {
        throw new Error(result.message || "Submission failed");
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unknown error";
      toast({
        title: "Submission Failed",
        description: msg || "There was a problem sending your message. Please try WhatsApp instead.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-2">Get in Touch</h2>
              <p className="text-muted-foreground mb-8">
                Fill out the form below and our team will contact you to discuss your child's academic future.
              </p>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1.5">Full Name</label>
                  <input
                    {...register("name")}
                    id="name"
                    type="text"
                    className="w-full h-11 px-4 rounded-md border border-input bg-transparent text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-transparent placeholder:text-muted-foreground"
                    placeholder="Enter your name"
                  />
                  {errors.name && <p className="text-xs text-destructive mt-1.5">{errors.name.message}</p>}
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">Email Address</label>
                    <input
                      {...register("email")}
                      id="email"
                      type="email"
                      className="w-full h-11 px-4 rounded-md border border-input bg-transparent text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-transparent placeholder:text-muted-foreground"
                      placeholder="Enter your email"
                    />
                    {errors.email && <p className="text-xs text-destructive mt-1.5">{errors.email.message}</p>}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-1.5">Phone Number</label>
                    <input
                      {...register("phone")}
                      id="phone"
                      type="tel"
                      className="w-full h-11 px-4 rounded-md border border-input bg-transparent text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-transparent placeholder:text-muted-foreground"
                      placeholder="Enter mobile number"
                    />
                    {errors.phone && <p className="text-xs text-destructive mt-1.5">{errors.phone.message}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1.5">Message</label>
                  <textarea
                    {...register("message")}
                    id="message"
                    rows={4}
                    className="w-full p-4 rounded-md border border-input bg-transparent text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-transparent placeholder:text-muted-foreground resize-none"
                    placeholder="How can we help you?"
                  />
                  {errors.message && <p className="text-xs text-destructive mt-1.5">{errors.message.message}</p>}
                </div>

                <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </motion.div>

            <motion.div
              className="flex flex-col justify-center"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-primary text-primary-foreground p-8 md:p-10 rounded-2xl shadow-lg">
                <h3 className="text-2xl font-serif font-bold mb-6">Contact Information</h3>

                <div className="space-y-6 mb-10">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-primary-foreground/70 shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-lg mb-1">Campus Address</h4>
                      <p className="text-primary-foreground/80 text-sm leading-relaxed">
                        1st Floor, Om Sai Sakshi Bunglow,<br />
                        Near Rohini Saree Center,<br />
                        Gunjal Baba Nagar, Hirawadi,<br />
                        Nashik, Maharashtra 422003
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <PhoneCall className="w-6 h-6 text-primary-foreground/70 shrink-0" />
                    <div>
                      <h4 className="font-semibold text-lg mb-1">Phone</h4>
                      <p className="text-primary-foreground/80 text-sm">
                        +91 79721 78566
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <Mail className="w-6 h-6 text-primary-foreground/70 shrink-0" />
                    <div>
                      <h4 className="font-semibold text-lg mb-1">Email</h4>
                      <p className="text-primary-foreground/80 text-sm">
                        info@arunavclasses.com
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-primary-foreground/20">
                  <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-primary-foreground/80">
                    Prefer immediate assistance?
                  </h4>
                  
                    href={`https://wa.me/91${_wc}?text=Hi%2C%20I%27m%20interested%20in%20Arunav%20Classes`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full h-12 px-6 rounded-md font-medium bg-[#25D366] text-white hover:bg-[#20bd5a] transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-primary gap-2"
                  >
                    <MessageCircle className="w-5 h-5 fill-current" />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
