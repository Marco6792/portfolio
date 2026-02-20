"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Github, ExternalLink, ArrowRight } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-stack MERN application with authentication, payment integration, and real-time inventory management.",
    tech: ["React", "Node.js", "MongoDB", "Express"],
    image: "/project1.jpg",
    github: "https://github.com/Marco6792/ecommerce",
    demo: "https://demo.vercel.store",
    accent: "from-indigo-500 to-violet-500",
  },
  {
    title: "AI-Powered Chat App",
    description:
      "Real-time chat platform with AI-driven features including sentiment analysis, translation, and smart responses via WebSockets.",
    tech: ["Next.js", "Socket.io", "OpenAI API", "MongoDB"],
    image: "/chat-app.jpg",
    github: "https://github.com/Marco6792/chat-ai",
    demo: "https://chat-ai-demo.vercel.app",
    accent: "from-violet-500 to-purple-500",
  },
  {
    title: "Smart Home Dashboard",
    description:
      "Comprehensive IoT dashboard for monitoring and controlling smart home devices with real-time data visualization.",
    tech: ["React", "TypeScript", "Node.js", "MQTT", "Chart.js"],
    image: "/smart-home.jpg",
    github: "https://github.com/Marco6792/smart-home",
    demo: "https://smart-home-dashboard.vercel.app",
    accent: "from-emerald-500 to-teal-500",
  },
  {
    title: "Restaurant Management",
    description:
      "Full-stack restaurant management system with order processing, inventory tracking, and real-time analytics.",
    tech: ["React", "Express.js", "PostgreSQL", "Redis", "Docker"],
    image: "/resturant-app.jpg",
    github: "https://github.com/Marco6792/restaurant-system",
    demo: "https://restaurant-system-demo.vercel.app",
    accent: "from-orange-500 to-amber-500",
  },
  {
    title: "Financial Portfolio Tracker",
    description:
      "Sophisticated investment tracker with real-time market data, portfolio analysis, and predictive analytics using machine learning.",
    tech: ["Next.js", "Python", "FastAPI", "TensorFlow", "AWS"],
    image: "/finance-app.jpg",
    github: "https://github.com/Marco6792/finance-tracker",
    demo: "https://finance-portfolio-demo.vercel.app",
    accent: "from-cyan-500 to-sky-500",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 bg-white dark:bg-[#060c1a]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 space-y-3"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            My Work
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">
            Featured Projects
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-lg">
            A selection of projects that showcase my skills and problem-solving approach
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative bg-white dark:bg-slate-900/60 rounded-2xl border border-slate-200/70 dark:border-slate-700/40 overflow-hidden hover:shadow-xl hover:shadow-black/8 dark:hover:shadow-black/40 hover:-translate-y-1 transition-all duration-400 flex flex-col"
            >
              {/* Image with gradient overlay */}
              <div className="relative w-full h-48 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-80 z-10`} />
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Links overlay */}
                <div className="absolute inset-0 z-20 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                    aria-label="GitHub"
                  >
                    <Github size={18} />
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                    aria-label="Live Demo"
                  >
                    <ExternalLink size={18} />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col flex-grow p-6 gap-4">
                <div className="space-y-2 flex-grow">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="text-xs font-medium rounded-full px-2.5 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-0"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                {/* Footer links */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
                  >
                    <Github size={14} />
                    Source
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors group/link"
                  >
                    Live Demo
                    <ArrowRight size={14} className="group-hover/link:translate-x-0.5 transition-transform" />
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
