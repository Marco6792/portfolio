"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, MapPin, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Toaster } from "@/components/ui/toaster";

const contactInfo = [
  { icon: Mail, label: "Email", value: "nebam0667@gmail.com", href: "mailto:nebam0667@gmail.com" },
  { icon: Github, label: "GitHub", value: "github.com/Marco6792", href: "https://github.com/Marco6792" },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/marco223", href: "https://linkedin.com/in/marco223" },
  { icon: MapPin, label: "Location", value: "Available Worldwide", href: null },
];

export function Contact() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        toast({ title: "Message sent!", description: "I'll get back to you soon." });
        form.reset();
      } else {
        throw new Error("Failed");
      }
    } catch {
      toast({ title: "Error", description: "Something went wrong. Please try again.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="section-label">{"// get_in_touch"}</p>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text">Let&apos;s Work Together</h2>
          <p className="fg-3 mt-3 text-base">Have a project in mind? Let&apos;s talk.</p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-8 max-w-5xl mx-auto">
          {/* Contact info column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 space-y-3"
          >
            {contactInfo.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass rounded-2xl p-4 flex items-center gap-4 hover:border-emerald-500/20 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-500/20 transition-colors">
                  <item.icon size={16} className="text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <p className="fg-4 text-xs uppercase tracking-wide font-mono">{item.label}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="fg-2 text-sm transition-colors"
                      onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent-color)")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "")}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className="fg-2 text-sm">{item.value}</span>
                  )}
                </div>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="glass-accent rounded-2xl p-6 mt-2"
            >
              <p className="font-semibold mb-1" style={{ color: "var(--accent-color)" }}>
                Open to opportunities
              </p>
              <p className="fg-3 text-sm leading-relaxed">
                Freelance, full-time, or contract — let&apos;s build something great.
              </p>
            </motion.div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-span-3"
          >
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="fg-4 text-xs font-mono uppercase tracking-wide">Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your name"
                    className="w-full glass rounded-xl px-4 py-3 text-sm fg-1 placeholder:fg-4 focus:border-emerald-500/40 focus:outline-none transition-colors bg-transparent"
                  />
                </div>
                <div className="space-y-2">
                  <label className="fg-4 text-xs font-mono uppercase tracking-wide">Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="your@email.com"
                    className="w-full glass rounded-xl px-4 py-3 text-sm fg-1 placeholder:fg-4 focus:border-emerald-500/40 focus:outline-none transition-colors bg-transparent"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="fg-4 text-xs font-mono uppercase tracking-wide">Message</label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full glass rounded-xl px-4 py-3 text-sm fg-1 placeholder:fg-4 focus:border-emerald-500/40 focus:outline-none transition-colors bg-transparent resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-semibold text-sm transition-all duration-300 glow-sm hover:glow flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Send size={15} /> Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      <Toaster />
    </section>
  );
}
