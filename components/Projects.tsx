"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "Full-stack MERN application with authentication, payment integration, and real-time inventory management.",
    tech: ["React", "Node.js", "MongoDB", "Express"],
    github: "https://github.com/Marco6792/ecommerce",
    demo: "https://demo.vercel.store",
    gradient: "from-blue-600/40 to-indigo-600/40",
    glow: "hover:border-blue-500/40",
  },
  {
    title: "AI-Powered Chat App",
    description:
      "Real-time chat with AI assistant, sentiment analysis, and smart responses via WebSockets.",
    tech: ["Next.js", "Socket.io", "OpenAI API", "MongoDB"],
    github: "https://github.com/Marco6792/chat-ai",
    demo: "https://chat-ai-demo.vercel.app",
    gradient: "from-violet-600/40 to-purple-600/40",
    glow: "hover:border-violet-500/40",
  },
  {
    title: "Smart Home Dashboard",
    description:
      "IoT dashboard for monitoring and controlling smart home devices with real-time data visualisation.",
    tech: ["React", "TypeScript", "MQTT", "Chart.js"],
    github: "https://github.com/Marco6792/smart-home",
    demo: "https://smart-home-dashboard.vercel.app",
    gradient: "from-emerald-600/40 to-teal-600/40",
    glow: "hover:border-emerald-500/40",
  },
  {
    title: "Restaurant Management",
    description:
      "Complete restaurant system with order processing, inventory tracking, and real-time analytics.",
    tech: ["React", "Express.js", "PostgreSQL", "Docker"],
    github: "https://github.com/Marco6792/restaurant-system",
    demo: "https://restaurant-system-demo.vercel.app",
    gradient: "from-orange-600/40 to-amber-600/40",
    glow: "hover:border-orange-500/40",
  },
  {
    title: "Financial Portfolio Tracker",
    description:
      "Investment tracker with real-time market data, AI-powered insights, and TensorFlow predictions.",
    tech: ["Next.js", "Python", "FastAPI", "TensorFlow"],
    github: "https://github.com/Marco6792/finance-tracker",
    demo: "https://finance-portfolio-demo.vercel.app",
    gradient: "from-cyan-600/40 to-sky-600/40",
    glow: "hover:border-cyan-500/40",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="section-label">{"// featured_work"}</p>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text">Projects</h2>
          <p className="text-white/35 mt-3 text-base">Things I&apos;ve built</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className={`glass rounded-2xl overflow-hidden border border-white/5 ${project.glow} transition-all duration-300 group flex flex-col`}
            >
              {/* Gradient header */}
              <div className={`relative h-36 bg-gradient-to-br ${project.gradient} overflow-hidden`}>
                {/* Hover icon overlay */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 glass rounded-full flex items-center justify-center text-white hover:text-blue-300 transition-colors"
                    aria-label="GitHub"
                  >
                    <Github size={17} />
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 glass rounded-full flex items-center justify-center text-white hover:text-blue-300 transition-colors"
                    aria-label="Live Demo"
                  >
                    <ExternalLink size={17} />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col flex-grow p-6 gap-4">
                <div className="flex-grow space-y-2">
                  <h3 className="font-semibold text-white/90 text-lg leading-snug group-hover:text-blue-300 transition-colors duration-200">
                    {project.title}
                  </h3>
                  <p className="text-white/40 text-sm leading-relaxed">{project.description}</p>
                </div>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-0.5 rounded-full glass-blue text-blue-300/70 text-xs"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Footer */}
                <div className="flex items-center gap-5 pt-2 border-t border-white/5">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-white/35 hover:text-blue-400 text-sm transition-colors"
                  >
                    <Github size={13} /> Source
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-white/35 hover:text-blue-400 text-sm transition-colors"
                  >
                    <ExternalLink size={13} /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
