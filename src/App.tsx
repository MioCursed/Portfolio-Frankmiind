import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { PORTFOLIO_DATA, VideoProject } from './data/portfolioData';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LongFormSection, ShortFormSection } from './components/VideoSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CinemaModal } from './components/CinemaModal';
import { Footer } from './components/Footer';

export default function App() {
  const content = PORTFOLIO_DATA;
  const [activeCinemaProjectId, setActiveCinemaProjectId] = useState<VideoProject['id'] | null>(
    null
  );

  const longProjects = content.projects.filter((p) => p.sectionId === 'long');
  const shortProjects = content.projects.filter((p) => p.sectionId === 'short');
  const featuredProject =
    content.projects.find((p) => p.sectionId === 'hero') ?? longProjects[0] ?? content.projects[0];
  const activeCinemaProject =
    activeCinemaProjectId !== null
      ? content.projects.find((p) => p.id === activeCinemaProjectId) ?? null
      : null;

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-canvas text-ink flex flex-col">
        <Header content={content} />

        <main className="flex-1">
          <Hero
            content={content}
            featuredProject={featuredProject}
            onOpenCinema={(project) => setActiveCinemaProjectId(project.id)}
          />

          <LongFormSection content={content} projects={longProjects} />

          <ShortFormSection content={content} projects={shortProjects} />

          <AboutSection content={content} />

          <ContactSection content={content} />
        </main>

        <Footer content={content} />

        <CinemaModal
          project={activeCinemaProject}
          closeAriaLabel={content.cinemaModalUI.closeAriaLabel}
          onClose={() => setActiveCinemaProjectId(null)}
        />
      </div>
    </MotionConfig>
  );
}
