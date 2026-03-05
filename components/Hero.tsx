"use client";

import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import Image from "next/image";
import { Github, Linkedin, ArrowDown, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Decorative grid */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `linear-gradient(rgba(16,185,129,1) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Extra ambient orbs */}
      <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] rounded-full bg-emerald-600/8 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-teal-600/6 blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 py-28 grid lg:grid-cols-2 gap-14 items-center">
        {/* ── Text column ── */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-7 text-center lg:text-left"
        >
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 glass-accent px-4 py-2 rounded-full text-sm font-medium"
            style={{ color: "var(--accent-color)" }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            Available for new projects
          </motion.div>

          {/* Name */}
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="font-mono text-base mb-1"
              style={{ color: "var(--accent-muted)" }}
            >
              Hi, I&apos;m
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-6xl sm:text-7xl font-bold gradient-text text-glow leading-tight"
            >
              Marco
            </motion.h1>
          </div>

          {/* Typing */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                2000,
                "Mobile App Developer",
                2000,
                "UI/UX Enthusiast",
                2000,
              ]}
              wrapper="p"
              speed={55}
              repeat={Infinity}
              className="text-xl font-mono min-h-[28px] text-emerald-600 dark:text-emerald-300/70"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-base leading-relaxed max-w-md mx-auto lg:mx-0 fg-2"
          >
            Crafting scalable web and mobile applications with modern
            technologies. Specialising in React, Next.js, and Node.js.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap gap-3 justify-center lg:justify-start"
          >
            <a
              href="#contact"
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full text-sm font-semibold transition-all duration-300 glow-sm hover:glow"
            >
              Get in Touch
            </a>
            <a
              href="#projects"
              className="px-6 py-3 glass fg-2 hover:fg-1 rounded-full text-sm font-semibold transition-all duration-300"
            >
              View Projects
            </a>
            <a
              href="/resume.pdf"
              className="px-6 py-3 glass fg-2 hover:fg-1 rounded-full text-sm font-semibold transition-all duration-300"
            >
              Resume ↗
            </a>
          </motion.div>

          {/* Socials */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85 }}
            className="flex items-center gap-4 justify-center lg:justify-start"
          >
            <span className="text-xs font-mono tracking-widest uppercase fg-4">Connect</span>
            <div className="h-px w-8 bg-current opacity-20" />
            {[
              { href: "https://github.com/Marco6792", icon: Github, label: "GitHub" },
              { href: "https://linkedin.com/in/marco223", icon: Linkedin, label: "LinkedIn" },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-full glass flex items-center justify-center fg-3 transition-all duration-200 hover:border-emerald-500/40"
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent-color)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "")}
              >
                <Icon size={16} />
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* ── Image column ── */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center items-center order-first lg:order-last"
        >
          <div className="relative">
            {/* Glow behind image */}
            <div className="absolute inset-0 rounded-full bg-emerald-500/15 blur-3xl scale-110 pointer-events-none" />

            {/* Spinning rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-6 rounded-full border border-dashed border-emerald-500/20"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-12 rounded-full border border-dashed border-emerald-400/10"
            />

            {/* Floating image */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-64 h-64 md:w-72 md:h-72 rounded-full overflow-hidden border-2 border-emerald-500/30 glow"
            >
              <Image
                src="/Gemini_Generated_Image_uzdjshuzdjshuzdj.png"
                alt="Marco — Full Stack Developer"
                fill
                className="object-cover"
                priority
              />
            </motion.div>

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.0, type: "spring" }}
              className="absolute -bottom-3 -right-3 md:-right-6 glass-accent px-4 py-2 rounded-full text-sm flex items-center gap-2"
              style={{ color: "var(--accent-color)" }}
            >
              <Sparkles size={13} />
              Open to Work
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 fg-4"
      >
        <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ArrowDown size={14} />
        </motion.div>
      </motion.div>
    </section>
  );
}
