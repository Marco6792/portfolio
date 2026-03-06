"use client";

import { motion } from "framer-motion";
import { Briefcase, Code2, Layers, Github, Linkedin, FileText } from "lucide-react";

const stats = [
  { icon: Briefcase, value: "4+", label: "Years of Experience", color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-500/10" },
  { icon: Layers, value: "20+", label: "Projects Completed", color: "text-teal-600 dark:text-teal-400", bg: "bg-teal-500/10" },
  { icon: Code2, value: "15+", label: "Technologies", color: "text-cyan-600 dark:text-cyan-400", bg: "bg-cyan-500/10" },
];

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="section-label">{"// who_i_am"}</p>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text">About Me</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass rounded-2xl p-8 space-y-5">
              <p className="fg-2 leading-relaxed">
                I&apos;m a passionate{" "}
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Full Stack Developer</span>{" "}
                with expertise in the MERN stack. With a strong foundation in JavaScript and
                TypeScript, I build modern web applications that are both beautiful and functional.
              </p>
              <p className="fg-2 leading-relaxed">
                My experience spans web and mobile development, with a focus on React,
                React Native, Node.js, and MongoDB — always aiming for clean, maintainable code
                and exceptional user experiences.
              </p>

              <ul className="space-y-2.5">
                {[
                  "MERN Stack specialist with production experience",
                  "React Native for cross-platform mobile apps",
                  "TypeScript-first development approach",
                  "Performance and UX focused",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 fg-3 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-sm rounded-full font-medium transition-all glow-sm"
                >
                  <FileText size={14} /> Resume
                </a>
                <a
                  href="https://github.com/Marco6792"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 glass fg-2 hover:fg-1 text-sm rounded-full font-medium transition-all"
                >
                  <Github size={14} /> GitHub
                </a>
                <a
                  href="https://linkedin.com/in/marco223"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 glass fg-2 hover:fg-1 text-sm rounded-full font-medium transition-all"
                >
                  <Linkedin size={14} /> LinkedIn
                </a>
              </div>
            </div>
          </motion.div>

          {/* Stats */}
          <div className="space-y-4">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.02 }}
                className="glass rounded-2xl p-6 flex items-center gap-6 hover:border-emerald-500/25 transition-all duration-300 group"
              >
                <div
                  className={`w-14 h-14 rounded-2xl ${stat.bg} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}
                >
                  <stat.icon size={24} className={stat.color} />
                </div>
                <div>
                  <p className={`text-4xl font-bold ${stat.color}`}>{stat.value}</p>
                  <p className="fg-3 text-sm mt-0.5">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
