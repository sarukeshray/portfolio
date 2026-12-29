import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Github, Linkedin, Send, CheckCircle } from "lucide-react";
import { personalInfo, socialLinks } from "@/config/portfolio";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import TiltCard from "@/components/TiltCard";


const hosted = import.meta.env.VITE_CONTACT_MODE === "netlify";

const Contact = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch(hosted ? "/" : "/api/contact", {
        method: "POST",
        headers: { "Content-Type": hosted ? "application/x-www-form-urlencoded" : "application/json" },
        body: hosted ? new URLSearchParams({ "form-name": "contact", ...formData }) : JSON.stringify(formData),
      });

      const data = hosted ? { success: res.ok, message: "Unable to submit your message." } : await res.json();

      if (!res.ok || data.success !== true) {
        throw new Error(data.message || "Something went wrong");
      }

      setIsSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setIsSubmitted(false), 3000);
    } catch (err) {
      setError(err instanceof Error && !(err instanceof SyntaxError) ? err.message : "Unable to save your message. Please try again.");
      setTimeout(() => setError(null), 5000);
    } finally {
      setIsLoading(false);
    }
  };

  const contactMethods = [
    {
      icon: Mail,
      label: "Email",
      value: personalInfo.email,
      href: socialLinks.email,
    },
    {
      icon: Github,
      label: "GitHub",
      value: "sarukeshray",
      href: socialLinks.github,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "sarukesh-vairam",
      href: socialLinks.linkedin,
    },
  ];

  return (
    <section id="contact" className="relative min-h-screen px-4 py-24">
      {/* Background elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute bottom-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-gradient-to-t from-primary/10 to-transparent blur-3xl"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      <div ref={ref} className="relative z-10 mx-auto max-w-5xl">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 font-display text-4xl font-bold sm:text-5xl">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Have a project in mind or want to collaborate? Feel free to reach out!
          </p>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-primary to-accent" />
        </motion.div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <TiltCard intensity={5}>
              <form onSubmit={handleSubmit} className="glass rounded-2xl p-4 sm:p-8">
                <div className="mb-6 space-y-4">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium text-foreground">
                      Name
                    </label>
                    <Input
                      id="name" maxLength={100}
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleChange}
                      className="border-border/50 bg-muted/50 focus:border-primary"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">
                      Email
                    </label>
                    <Input
                      id="email" maxLength={100}
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="border-border/50 bg-muted/50 focus:border-primary"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="mb-2 block text-sm font-medium text-foreground">
                      Message
                    </label>
                    <Textarea
                      id="message" maxLength={5000}
                      placeholder="Tell me about your project..."
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="border-border/50 bg-muted/50 focus:border-primary"
                      required
                    />
                  </div>
                  {error && (
                    <p role="alert" className="text-sm text-red-400">{error}</p>
                  )}
                </div>

                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    type="submit"
                    disabled={isLoading || isSubmitted}
                    className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground"
                    style={{
                      boxShadow: "0 0 20px hsl(270 91% 65% / 0.3)",
                    }}
                  >
                    {isSubmitted ? (
                      <>
                        <CheckCircle className="mr-2 h-4 w-4" />
                        {hosted ? "Message submitted!" : "Saved locally!"}
                      </>
                    ) : isLoading ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="h-5 w-5 rounded-full border-2 border-primary-foreground border-t-transparent"
                      />
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        {hosted ? "Send message" : "Save message locally"}
                      </>
                    )}
                  </Button>
                </motion.div>
              </form>
            </TiltCard>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col justify-center"
          >
            <h3 className="mb-6 text-2xl font-bold text-foreground">
              Let's connect
            </h3>
            <p className="mb-8 text-muted-foreground">
              I'm always open to discussing new projects, creative ideas, or opportunities
              to be part of your visions.
            </p>

            <div className="space-y-4">
              {contactMethods.map((method, index) => (
                <motion.a
                  key={method.label}
                  href={method.href}
                  target={method.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="group flex items-center gap-2 sm:gap-4 rounded-xl bg-muted/30 p-4 transition-all hover:bg-muted/50"
                  whileHover={{ x: 10 }}
                >
                  <div
                    className="rounded-lg bg-primary/10 p-3 transition-colors group-hover:bg-primary/20"
                    style={{
                      boxShadow: "0 0 15px hsl(270 91% 65% / 0.2)",
                    }}
                  >
                    <method.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{method.label}</p>
                    <p className="break-all font-medium text-foreground">{method.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-24 text-center text-sm text-muted-foreground"
        >
          <p>
            © {new Date().getFullYear()} {personalInfo.name}. Built with ❤️ and lots of ☕
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
