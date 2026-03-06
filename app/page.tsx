import { Hero } from '@/components/Hero'
import { About } from '@/components/About'
import { BentoGrid } from '@/components/BentoGrid'
import { Projects } from '@/components/Projects'
import { Contact } from '@/components/Contact'
import { Skills } from '@/components/Skills'

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <BentoGrid />
      <Skills />
      <Projects />
      <Contact />
      <footer className="py-8 border-t border-white/5 text-center text-white/20 text-xs font-mono">
        © 2024 Marco · Built with Next.js
      </footer>
    </main>
  )
}
