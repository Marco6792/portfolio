"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FileText, Github, Linkedin, Code2, Briefcase, Layers } from "lucide-react";

const stats = [
  {
    label: "Years of Experience",
    value: "4+",
    icon: Briefcase,
    color: "text-indigo-600 dark:text-indigo-400",
    bg: "bg-indigo-50 dark:bg-indigo-950/50",
  },
  {
    label: "Projects Completed",
    value: "20+",
    icon: Layers,
    color: "text-violet-600 dark:text-violet-400",
    bg: "bg-violet-50 dark:bg-violet-950/50",
  },
  {
    label: "Technologies",
    value: "15+",
    icon: Code2,
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-50 dark:bg-emerald-950/50",
  },
];

export function About() {
  return (
    <section id="about" className="py-24 bg-white dark:bg-[#060c1a]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          {/* Header */}
          <div className="text-center space-y-3 mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              Who I Am
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">
              About Me
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-lg max-w-xl mx-auto">
              Turning ideas into reality through clean, purposeful code
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Text + Buttons */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-6"
            >
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                I&apos;m a passionate{" "}
                <span className="text-indigo-600 dark:text-indigo-400 font-semibold">
                  Full Stack Developer
                </span>{" "}
                with expertise in the MERN stack. With a strong foundation in
                JavaScript and TypeScript, I create modern web applications that
                are both beautiful and functional.
              </p>
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                My experience spans across web and mobile development, with a
                focus on React, React Native, Node.js, and MongoDB. I&apos;m
                dedicated to writing clean, maintainable code and creating
                exceptional user experiences.
              </p>

              {/* Highlights */}
              <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                {[
                  "MERN Stack specialist",
                  "React Native mobile development",
                  "TypeScript & modern tooling",
                  "UI/UX focused development",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  asChild
                  className="rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white shadow-md shadow-indigo-500/20"
                >
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <FileText className="h-4 w-4" />
                    Download Resume
                  </a>
                </Button>
                <Button
                  variant="outline"
                  asChild
                  className="rounded-full hover:border-indigo-400 dark:hover:border-indigo-600 hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  <a
                    href="https://github.com/Marco6792"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                </Button>
                <Button
                  variant="outline"
                  asChild
                  className="rounded-full hover:border-indigo-400 dark:hover:border-indigo-600 hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  <a
                    href="https://linkedin.com/in/marco223"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                </Button>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-1 gap-4"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + index * 0.12 }}
                  className="group flex items-center gap-5 p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/40 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
                >
                  <div
                    className={`flex-shrink-0 w-14 h-14 rounded-2xl ${stat.bg} flex items-center justify-center ${stat.color}`}
                  >
                    <stat.icon size={24} />
                  </div>
                  <div>
                    <p className="text-4xl font-bold text-slate-900 dark:text-white">
                      {stat.value}
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
