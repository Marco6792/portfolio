"use client";

import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import Image from "next/image";
import { Github, Linkedin, ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-white dark:bg-[#060c1a]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#6366f108_1px,transparent_1px),linear-gradient(to_bottom,#6366f108_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Gradient orbs */}
      <div className="absolute top-0 left-0 w-[700px] h-[700px] bg-indigo-400/15 dark:bg-indigo-700/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-violet-400/15 dark:bg-violet-700/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="container relative z-10 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center lg:text-left space-y-8"
          >
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-indigo-200 dark:border-indigo-800/60 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 text-sm font-medium mx-auto lg:mx-0"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Available for new projects
            </motion.div>

            {/* Headline */}
            <div className="space-y-2">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1]"
              >
                <span className="text-slate-900 dark:text-white">Hi, I&apos;m </span>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 dark:from-indigo-400 dark:via-violet-400 dark:to-purple-400">
                  Marco
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="text-2xl sm:text-3xl font-medium text-slate-500 dark:text-slate-400 min-h-[40px]"
              >
                <TypeAnimation
                  sequence={[
                    "Full Stack Developer",
                    1800,
                    "Mobile App Developer",
                    1800,
                    "UI/UX Enthusiast",
                    1800,
                  ]}
                  wrapper="span"
                  speed={55}
                  repeat={Infinity}
                />
              </motion.p>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-lg text-slate-600 dark:text-slate-400 max-w-lg mx-auto lg:mx-0 leading-relaxed"
            >
              Crafting beautiful, high-performance web experiences with modern
              technologies. Let&apos;s build something amazing together.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start"
            >
              <a
                href="#contact"
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold transition-all duration-300 shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 hover:-translate-y-0.5"
              >
                Get in Touch
              </a>
              <a
                href="#projects"
                className="px-8 py-3.5 rounded-full border-2 border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-600 bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 font-semibold transition-all duration-300 hover:-translate-y-0.5 backdrop-blur-sm"
              >
                View Projects
              </a>
              <a
                href="/resume.pdf"
                download
                className="px-8 py-3.5 rounded-full border-2 border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-600 bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 font-semibold transition-all duration-300 hover:-translate-y-0.5 backdrop-blur-sm"
              >
                Resume
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex items-center gap-4 justify-center lg:justify-start"
            >
              <span className="text-sm text-slate-500 dark:text-slate-500 font-medium">
                Connect
              </span>
              <div className="h-px w-8 bg-slate-300 dark:bg-slate-700" />
              <div className="flex gap-3">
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
                    className="w-10 h-10 rounded-full flex items-center justify-center border border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-slate-600 dark:text-slate-400 transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, type: "spring", stiffness: 80, delay: 0.1 }}
            className="relative order-first lg:order-last flex justify-center items-center"
          >
            <div className="relative w-72 h-72 lg:w-80 lg:h-80">
              {/* Spinning decorative rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-5 rounded-full border border-dashed border-indigo-300/50 dark:border-indigo-600/30"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-10 rounded-full border border-dashed border-violet-300/30 dark:border-violet-600/20"
              />

              {/* Glow effect */}
              <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 blur-3xl opacity-20 dark:opacity-30" />

              {/* Floating image */}
              <motion.div
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-full h-full"
              >
                <div className="w-full h-full rounded-full overflow-hidden ring-4 ring-white dark:ring-slate-800 shadow-2xl shadow-indigo-500/20">
                  <Image
                    src="/Gemini_Generated_Image_uzdjshuzdjshuzdj.png"
                    alt="Marco - Full Stack Developer"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </motion.div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.0, type: "spring" }}
                className="absolute -bottom-2 -right-2 lg:-right-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-2.5 shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Open to Work</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400 dark:text-slate-600"
      >
        <span className="text-xs uppercase tracking-[0.2em] font-medium">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ArrowDown size={14} />
        </motion.div>
      </motion.div>
    </section>
  );
}
