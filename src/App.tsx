import { MotionConfig } from 'motion/react';
import { PORTFOLIO_DATA } from './data/portfolioData';
import { Hero } from './components/Hero';
import { LongFormSection, ShortFormSection } from './components/VideoSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Connector } from './components/Layout';
import { Footer } from './components/Footer';
import { BackgroundCanvas } from './components/BackgroundCanvas';

/**
 * Layout follows the Carrd page: one centered column of separate boxes,
 * linked by vertical lines, over an isometric line pattern.
 */
export default function App() {
  const content = PORTFOLIO_DATA;
  const longProjects = content.projects.filter((p) => p.sectionId === 'long');
  const shortProjects = content.projects.filter((p) => p.sectionId === 'short');

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="iso-backdrop min-h-screen text-ink">
        <BackgroundCanvas />
        <main className="px-4 sm:px-8">
          <Hero content={content} />
          <Connector />
          <LongFormSection content={content} projects={longProjects} />
          <Connector />
          <ShortFormSection content={content} projects={shortProjects} />
          <Connector />
          <AboutSection content={content} />
          <Connector />
          <ContactSection content={content} />
          <Connector size="sm" />
        </main>
        <Footer content={content} />
      </div>
    </MotionConfig>
  );
}
