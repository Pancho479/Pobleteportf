import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { PullCord } from 'pullcord';
import 'pullcord/pullcord.css';
import AmbientDots from './components/AmbientDots';
import Header from './components/Header';
import PullCordHint from './components/PullCordHint';
import Hero from './components/Hero';
import Proyectos from './components/Proyectos';
import SobreMi from './components/SobreMi';
import StackMarquee from './components/StackMarquee';
import Contacto from './components/Contacto';
import ProjectModal from './components/ProjectModal';
import type { Project } from './data/projects';

function getInitialDark(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return localStorage.getItem('fp-theme') === 'dark';
  } catch {
    return false;
  }
}

export default function App() {
  const [dark, setDark] = useState<boolean>(getInitialDark);
  const [hasPulled, setHasPulled] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [initialSlide, setInitialSlide] = useState(0);

  useEffect(() => {
    const theme = dark ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', dark ? '#0F2A30' : '#F5F1E8');
    }
    try {
      localStorage.setItem('fp-theme', theme);
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, [dark]);

  const handleSelectProject = (project: Project, slide = 0) => {
    setInitialSlide(slide);
    setSelectedProject(project);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--theme-bg)] text-[var(--theme-fg)] transition-colors duration-400">
        <AmbientDots />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-[var(--theme-btn-bg)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[var(--theme-btn-fg)]"
        >
          Saltar al contenido principal
        </a>

        <div className="relative z-10">
          <Header />

          {/* Hanging ceiling pull-cord emerging from behind the top-right header bar */}
          <PullCord
            onPull={() => {
              setHasPulled(true);
              setDark((d) => !d);
            }}
            pulled={!dark}
            ariaLabel={dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
          />
          <PullCordHint dropped={hasPulled} />

          <main id="main-content">
            <Hero />
            <Proyectos onSelectProject={handleSelectProject} />
            <SobreMi />
            <StackMarquee />
          </main>

          <Contacto />
        </div>

        <ProjectModal
          project={selectedProject}
          initialSlide={initialSlide}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}
