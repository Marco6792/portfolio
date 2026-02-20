"use client";

import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaGitAlt,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaDocker,
} from "react-icons/fa";
import { SiTypescript, SiTailwindcss, SiNextdotjs } from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";

const skills = [
  { name: "React", icon: FaReact, color: "text-sky-500", bg: "bg-sky-50 dark:bg-sky-950/40", border: "border-sky-200/60 dark:border-sky-800/40" },
  { name: "React Native", icon: TbBrandReactNative, color: "text-sky-500", bg: "bg-sky-50 dark:bg-sky-950/40", border: "border-sky-200/60 dark:border-sky-800/40" },
  { name: "Next.js", icon: SiNextdotjs, color: "text-slate-800 dark:text-slate-100", bg: "bg-slate-100 dark:bg-slate-800/60", border: "border-slate-200/60 dark:border-slate-700/40" },
  { name: "TypeScript", icon: SiTypescript, color: "text-blue-600", bg: "bg-blue-50 dark:bg-blue-950/40", border: "border-blue-200/60 dark:border-blue-800/40" },
  { name: "Node.js", icon: FaNodeJs, color: "text-green-600", bg: "bg-green-50 dark:bg-green-950/40", border: "border-green-200/60 dark:border-green-800/40" },
  { name: "HTML5", icon: FaHtml5, color: "text-orange-500", bg: "bg-orange-50 dark:bg-orange-950/40", border: "border-orange-200/60 dark:border-orange-800/40" },
  { name: "CSS3", icon: FaCss3Alt, color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-950/40", border: "border-blue-200/60 dark:border-blue-800/40" },
  { name: "JavaScript", icon: FaJs, color: "text-yellow-500", bg: "bg-yellow-50 dark:bg-yellow-950/40", border: "border-yellow-200/60 dark:border-yellow-800/40" },
  { name: "Tailwind", icon: SiTailwindcss, color: "text-cyan-500", bg: "bg-cyan-50 dark:bg-cyan-950/40", border: "border-cyan-200/60 dark:border-cyan-800/40" },
  { name: "Git", icon: FaGitAlt, color: "text-orange-600", bg: "bg-orange-50 dark:bg-orange-950/40", border: "border-orange-200/60 dark:border-orange-800/40" },
  { name: "Docker", icon: FaDocker, color: "text-blue-600", bg: "bg-blue-50 dark:bg-blue-950/40", border: "border-blue-200/60 dark:border-blue-800/40" },
  { name: "MongoDB", icon: FaDatabase, color: "text-green-500", bg: "bg-green-50 dark:bg-green-950/40", border: "border-green-200/60 dark:border-green-800/40" },
];

export function Skills() {
  return (
    <section
      id="skills"
      className="py-24 relative overflow-hidden bg-slate-50 dark:bg-[#060c1a]"
    >
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#6366f106_1px,transparent_1px),linear-gradient(to_bottom,#6366f106_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Ambient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-indigo-400/8 dark:bg-indigo-700/8 rounded-full blur-[160px] pointer-events-none" />

      <div className="container px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-3">
            My Stack
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Skills & Technologies
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-lg">
            Technologies I work with daily to bring ideas to life
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 max-w-4xl mx-auto">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ scale: 1.05, y: -4 }}
              className={`group relative flex flex-col items-center gap-3 p-5 rounded-2xl border ${skill.border} ${skill.bg} hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-black/30 transition-all duration-300 cursor-default`}
            >
              <skill.icon className={`w-10 h-10 ${skill.color} transition-transform group-hover:scale-110`} />
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300 text-center leading-tight">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
