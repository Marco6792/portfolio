"use client";

import { motion } from "framer-motion";
import { Code2, Briefcase, Star, Rocket, Zap, Users } from "lucide-react";

const items = [
  {
    title: "Frontend Mastery",
    description: "Creating seamless user experiences with React, Next.js, and modern CSS frameworks",
    icon: <Code2 className="w-6 h-6" />,
    delay: 0.1,
    className: "md:col-span-2 md:row-span-2",
    gradient: "from-indigo-500/10 to-violet-500/10 dark:from-indigo-500/15 dark:to-violet-500/15",
    iconBg: "bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400",
    accent: "text-indigo-600 dark:text-indigo-400",
    stat: "3+ Years",
  },
  {
    title: "Experience",
    description: "4+ years crafting digital solutions across industries",
    icon: <Briefcase className="w-6 h-6" />,
    delay: 0.2,
    className: "md:col-span-1 md:row-span-1",
    gradient: "from-emerald-500/10 to-teal-500/10 dark:from-emerald-500/15 dark:to-teal-500/15",
    iconBg: "bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400",
    accent: "text-emerald-600 dark:text-emerald-400",
    stat: "4+",
  },
  {
    title: "Projects",
    description: "20+ successful projects delivered to clients worldwide",
    icon: <Star className="w-6 h-6" />,
    delay: 0.3,
    className: "md:col-span-1 md:row-span-1",
    gradient: "from-amber-500/10 to-orange-500/10 dark:from-amber-500/15 dark:to-orange-500/15",
    iconBg: "bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-400",
    accent: "text-amber-600 dark:text-amber-400",
    stat: "20+",
  },
  {
    title: "Innovation",
    description: "Pushing the boundaries of what's possible with emerging tech",
    icon: <Rocket className="w-6 h-6" />,
    delay: 0.4,
    className: "md:col-span-1 md:row-span-1",
    gradient: "from-pink-500/10 to-rose-500/10 dark:from-pink-500/15 dark:to-rose-500/15",
    iconBg: "bg-pink-100 dark:bg-pink-900/50 text-pink-600 dark:text-pink-400",
    accent: "text-pink-600 dark:text-pink-400",
    stat: null,
  },
  {
    title: "Performance",
    description: "Optimized for speed, accessibility, and core web vitals",
    icon: <Zap className="w-6 h-6" />,
    delay: 0.5,
    className: "md:col-span-1 md:row-span-1",
    gradient: "from-violet-500/10 to-indigo-500/10 dark:from-violet-500/15 dark:to-indigo-500/15",
    iconBg: "bg-violet-100 dark:bg-violet-900/50 text-violet-600 dark:text-violet-400",
    accent: "text-violet-600 dark:text-violet-400",
    stat: "100 score",
  },
  {
    title: "Collaboration",
    description: "Working closely with teams and clients to achieve greatness together",
    icon: <Users className="w-6 h-6" />,
    delay: 0.6,
    className: "md:col-span-2 md:row-span-1",
    gradient: "from-cyan-500/10 to-sky-500/10 dark:from-cyan-500/15 dark:to-sky-500/15",
    iconBg: "bg-cyan-100 dark:bg-cyan-900/50 text-cyan-600 dark:text-cyan-400",
    accent: "text-cyan-600 dark:text-cyan-400",
    stat: null,
  },
];

export function BentoGrid() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-slate-50 dark:bg-[#070d1c]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#6366f106_1px,transparent_1px),linear-gradient(to_bottom,#6366f106_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Ambient blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-400/10 dark:bg-indigo-700/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-violet-400/10 dark:bg-violet-700/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto max-w-5xl px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-3">
            What I Bring
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">
            What I Do
          </h2>
          <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-lg">
            Combining creativity with technical expertise to deliver exceptional digital experiences
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: item.delay }}
              className={`group relative overflow-hidden rounded-2xl border border-slate-200/70 dark:border-slate-700/40 bg-white/80 dark:bg-slate-900/60 backdrop-blur-sm hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-black/30 transition-all duration-500 p-7 ${item.className}`}
            >
              {/* Gradient background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-60 group-hover:opacity-100 transition-opacity duration-500`}
              />

              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent dark:via-white/5 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />

              <div className="relative z-10 h-full flex flex-col justify-between gap-4">
                <div className="space-y-4">
                  <span
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${item.iconBg} shadow-sm`}
                  >
                    {item.icon}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {item.stat && (
                  <p className={`text-4xl font-bold ${item.accent}`}>
                    {item.stat}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
