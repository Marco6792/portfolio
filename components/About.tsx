"use client";

import { motion } from "framer-motion";
import { Briefcase, Code2, Layers, Github, Linkedin, FileText } from "lucide-react";

const stats = [
  { icon: Briefcase, value: "4+", label: "Years of Experience", color: "text-blue-400", bg: "bg-blue-500/10" },
  { icon: Layers, value: "20+", label: "Projects Completed", color: "text-cyan-400", bg: "bg-cyan-500/10" },
  { icon: Code2, value: "15+", label: "Technologies", color: "text-indigo-400", bg: "bg-indigo-500/10" },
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
              <p className="text-white/60 leading-relaxed">
                I&apos;m a passionate{" "}
                <span className="text-blue-400 font-semibold">Full Stack Developer</span>{" "}
                with expertise in the MERN stack. With a strong foundation in JavaScript and
                TypeScript, I build modern web applications that are both beautiful and functional.
              </p>
              <p className="text-white/60 leading-relaxed">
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
                  <li key={item} className="flex items-center gap-3 text-white/45 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm rounded-full font-medium transition-all glow-blue-sm"
                >
                  <FileText size={14} /> Resume
                </a>
                <a
                  href="https://github.com/Marco6792"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 glass text-white/60 hover:text-white text-sm rounded-full font-medium transition-all"
                >
                  <Github size={14} /> GitHub
                </a>
                <a
                  href="https://linkedin.com/in/marco223"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 glass text-white/60 hover:text-white text-sm rounded-full font-medium transition-all"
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
                className="glass rounded-2xl p-6 flex items-center gap-6 border border-white/5 hover:border-blue-500/25 transition-all duration-300 group"
              >
                <div
                  className={`w-14 h-14 rounded-2xl ${stat.bg} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}
                >
                  <stat.icon size={24} className={stat.color} />
                </div>
                <div>
                  <p className={`text-4xl font-bold ${stat.color}`}>{stat.value}</p>
                  <p className="text-white/40 text-sm mt-0.5">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
