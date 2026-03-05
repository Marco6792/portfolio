"use client";

import { motion } from "framer-motion";
import { Code2, Briefcase, Star, Rocket, Zap, Users } from "lucide-react";

const items = [
  {
    icon: Code2,
    title: "Frontend Mastery",
    description: "Pixel-perfect UIs with React, Next.js and modern CSS frameworks",
    stat: "3+ Years",
    className: "md:col-span-2 md:row-span-2",
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "hover:border-emerald-500/30",
  },
  {
    icon: Briefcase,
    title: "Experience",
    description: "4+ years crafting digital solutions across industries",
    stat: "4+",
    className: "",
    color: "text-teal-600 dark:text-teal-400",
    bg: "bg-teal-500/10",
    border: "hover:border-teal-500/30",
  },
  {
    icon: Star,
    title: "Projects",
    description: "20+ successful projects delivered worldwide",
    stat: "20+",
    className: "",
    color: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-500/10",
    border: "hover:border-amber-500/30",
  },
  {
    icon: Rocket,
    title: "Innovation",
    description: "Pushing boundaries with emerging technologies",
    stat: null,
    className: "",
    color: "text-pink-600 dark:text-pink-400",
    bg: "bg-pink-500/10",
    border: "hover:border-pink-500/30",
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Lighthouse 100 scores, optimised for speed",
    stat: "100",
    className: "md:col-span-2",
    color: "text-yellow-600 dark:text-yellow-400",
    bg: "bg-yellow-500/10",
    border: "hover:border-yellow-500/30",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Agile teams, code reviews, open source contributions",
    stat: null,
    className: "",
    color: "text-cyan-600 dark:text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "hover:border-cyan-500/30",
  },
];

export function BentoGrid() {
  return (
    <section className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="section-label">{"// what_i_bring"}</p>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text">What I Do</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[160px] gap-4">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ scale: 1.01 }}
              className={`glass rounded-2xl p-6 flex flex-col justify-between ${item.border} transition-all duration-300 group overflow-hidden relative ${item.className}`}
            >
              {/* Shimmer on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.04] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

              <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center flex-shrink-0`}>
                <item.icon size={19} className={item.color} />
              </div>

              <div>
                {item.stat && (
                  <p className={`text-3xl font-bold ${item.color} mb-0.5`}>{item.stat}</p>
                )}
                <p className="fg-1 font-semibold text-base">{item.title}</p>
                <p className="fg-3 text-sm mt-1 leading-snug">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
