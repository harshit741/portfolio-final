import { useState } from 'react'
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import CareerSection from './components/CareerSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';
import './App.css';

function App() {
  return (
    <div className="bg-background text-on-surface font-body selection:bg-primary/30 selection:text-primary">
      <nav className="fixed top-0 w-full z-50 bg-surface-container-highest/60 backdrop-blur-xl">
        <div className="flex justify-between items-center px-8 py-4 max-w-8xl mx-auto">
          <div className="text-xl font-black text-[#f6f6fc] tracking-tighter font-headline">Harshit</div>
          <div className="hidden md:flex items-center gap-8">
            <a className="font-headline font-bold tracking-tight text-[#f6f6fc]/70 hover:text-[#f6f6fc] transition-colors" href="#hero">Hero</a>
            <a className="font-headline font-bold tracking-tight text-[#f6f6fc]/70 hover:text-[#f6f6fc] transition-colors" href="#projects">Projects</a>
            <a className="font-headline font-bold tracking-tight text-[#f6f6fc]/70 hover:text-[#f6f6fc] transition-colors" href="#skills">Stack</a>
            <a className="font-headline font-bold tracking-tight text-[#f6f6fc]/70 hover:text-[#f6f6fc] transition-colors" href="#career">Experience</a>
            <a className="font-headline font-bold tracking-tight text-[#b1a1ff] border-b-2 border-[#b1a1ff] pb-1" href="#contact">Contact</a>
          </div>
          <button className="bg-gradient-to-br from-primary to-primary-dim text-on-primary-fixed font-label font-bold py-2 px-6 rounded-full active:scale-95 transition-all">
            Resume
          </button>
        </div>
      </nav>

      <main>
        <section id="hero" className="relative pt-24">
          <HeroSection />
        </section>
        <section id="projects" className="relative pt-24">
          <ProjectsSection />
        </section>
        <section id="skills" className="relative pt-24">
          <SkillsSection />
        </section>
        <section id="career" className="relative pt-24">
          <CareerSection />
        </section>
        <section id="contact" className="relative pt-24">
          <ContactSection />
        </section>

        <footer className="w-full py-12 px-8 bg-[#0c0e12] border-t border-outline-variant/5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 max-w-7xl mx-auto">
            <div className="text-lg font-bold text-[#f6f6fc] font-headline">Code & Craft</div>
            <div className="font-['Inter'] text-sm leading-relaxed text-[#f6f6fc]/60 text-center md:text-left">
              © 2026 Harshit Singh. Built with harshitsingh.works
            </div>
            <div className="flex gap-6">
              <a className="text-[#f6f6fc]/40 hover:text-[#00d2fd] transition-colors hover:-translate-y-0.5" href="#">
                <span className="material-symbols-outlined">terminal</span>
              </a>
              <a className="text-[#f6f6fc]/40 hover:text-[#00d2fd] transition-colors hover:-translate-y-0.5" href="#">
                <span className="material-symbols-outlined">code</span>
              </a>
              <a className="text-[#f6f6fc]/40 hover:text-[#00d2fd] transition-colors hover:-translate-y-0.5" href="#">
                <span className="material-symbols-outlined">share</span>
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}

export default App;
