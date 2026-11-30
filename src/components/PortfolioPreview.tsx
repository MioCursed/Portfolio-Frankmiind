import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import type { Locale, PortfolioContent, VideoProject } from '../data/portfolioData';
import { getPortfolioData } from '../data/portfolioData';
import { buildYoutubeEmbedUrl } from '../utils/portfolioUtils';
import './PortfolioPreview.css';

interface PreviewHeaderProps {
  content: PortfolioContent;
  locale: Locale;
  onToggleLocale: (locale: Locale) => void;
}

interface ProjectCardProps {
  project: VideoProject;
  locale: Locale;
  onExpand: (project: VideoProject) => void;
}

function updateMetaContent(
  key: string,
  value: string,
  attribute: 'name' | 'property' = 'name'
): () => void {
  let element = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  const created = !element;

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.append(element);
  }

  const previousValue = element.content;
  element.content = value;

  return () => {
    if (created) {
      element?.remove();
    } else if (element) {
      element.content = previousValue;
    }
  };
}

function restoreAttribute(element: HTMLElement, name: string, value: string | null) {
  if (value === null) {
    element.removeAttribute(name);
  } else {
    element.setAttribute(name, value);
  }
}

export function PortfolioPreview() {
  const [locale, setLocale] = useState<Locale>('en-US');
  const [activeProject, setActiveProject] = useState<VideoProject | null>(null);
  const content = getPortfolioData(locale);
  const shortProject =
    content.projects.find((project) => project.sectionId === 'short') ?? content.projects[0];
  const longProjects = content.projects.filter((project) => project.sectionId === 'long');

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    const previousTitle = document.title;
    const pageTitle =
      locale === 'en-US'
        ? `${content.fullHandle}: video editing for YouTubers`
        : `${content.fullHandle}: edição de vídeo para YouTubers`;
    const previousLang = root.lang;
    const previousBackground = root.style.backgroundColor;
    const previousBodyBackground = body.style.backgroundColor;
    const previousAttributes = {
      type: root.getAttribute('data-type'),
      radius: root.getAttribute('data-radius'),
      buttons: root.getAttribute('data-buttons'),
    };
    const restores = [
      updateMetaContent('page-type', 'service'),
      updateMetaContent('site-kind', 'other'),
      updateMetaContent('theme-color', '#040500'),
      updateMetaContent('description', content.about.bio),
      updateMetaContent('og:title', pageTitle, 'property'),
      updateMetaContent('og:description', content.about.bioExtra, 'property'),
      updateMetaContent(
        'og:image',
        `${window.location.origin}${content.about.avatarSrc}`,
        'property'
      ),
    ];

    root.lang = locale;
    root.dataset.type = 'service';
    root.dataset.radius = 'soft';
    root.dataset.buttons = 'solid';
    root.style.backgroundColor = '#040500';
    body.style.backgroundColor = '#040500';
    document.title = pageTitle;

    return () => {
      document.title = previousTitle;
      root.lang = previousLang;
      root.style.backgroundColor = previousBackground;
      body.style.backgroundColor = previousBodyBackground;
      restoreAttribute(root, 'data-type', previousAttributes.type);
      restoreAttribute(root, 'data-radius', previousAttributes.radius);
      restoreAttribute(root, 'data-buttons', previousAttributes.buttons);
      restores.reverse().forEach((restore) => restore());
    };
  }, [content.about.bio, content.fullHandle, locale]);

  const openProject = (project: VideoProject) => setActiveProject(project);
  const closeProject = () => setActiveProject(null);

  if (!shortProject) {
    throw new Error('Portfolio preview requires at least one short-form project.');
  }

  return (
    <div className="portfolio-preview">
      <a className="preview-skip-link" href="#preview-main">
        {locale === 'en-US' ? 'Skip to content' : 'Pular para o conteúdo'}
      </a>

      <PreviewHeader
        content={content}
        locale={locale}
        onToggleLocale={setLocale}
      />

      <main id="preview-main">
        <section id="home" className="preview-hero" aria-labelledby="preview-hero-title">
          <div className="preview-wrap preview-hero__grid">
            <div className="preview-hero__copy">
              <p className="preview-status">
                <span className="preview-status__dot" aria-hidden="true" />
                {content.availabilityStatus}
                <span className="preview-status__separator" aria-hidden="true">·</span>
                {content.projects.length}{' '}
                {locale === 'en-US' ? 'video edits' : 'vídeos editados'}
              </p>
              <h1 id="preview-hero-title">
                {content.heroHeadlinePrefix}
                <span>{content.heroHeadlineHighlight}.</span>
              </h1>
              <div className="preview-hero__actions">
                <a
                  className="preview-button preview-button--primary"
                  href={content.heroPrimaryCta.href}
                >
                  {content.heroPrimaryCta.label}
                  <ArrowUpRight aria-hidden="true" />
                </a>
                <a
                  className="preview-button preview-button--secondary"
                  href={content.heroSecondaryCta.href}
                >
                  {content.heroSecondaryCta.label}
                </a>
              </div>
            </div>

            <div className="preview-hero__portrait">
              <div className="preview-portrait-frame">
                <img src={content.about.avatarSrc} alt={content.about.avatarAlt} />
              </div>
            </div>
          </div>
        </section>

        <section id="short" className="preview-section" aria-labelledby="preview-short-title">
          <div className="preview-wrap">
            <header className="preview-section__heading">
              <p className="preview-eyebrow">{content.shortFormBreakdown.eyebrow}</p>
              <h2 id="preview-short-title">{shortProject.sectionHeading}</h2>
            </header>

            <div className="preview-short-layout">
              <ProjectCard project={shortProject} locale={locale} onExpand={openProject} />
              <div className="preview-short-details">
                <h3>{content.shortFormBreakdown.headline}</h3>
                <p className="preview-copy">{content.shortFormBreakdown.summary}</p>
                <ul className="preview-highlight-list">
                  {content.shortFormBreakdown.highlights.map((highlight) => (
                    <li key={highlight.index}>
                      <span>{highlight.title}</span>
                      <p>{highlight.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section
          id="long"
          className="preview-section preview-section--surface"
          aria-labelledby="preview-long-title"
        >
          <div className="preview-wrap">
            <header className="preview-section__heading">
              <p className="preview-eyebrow">{content.longFormUI.eyebrow}</p>
              <h2 id="preview-long-title">{content.longFormUI.heading}</h2>
            </header>

            <div className="preview-long-grid">
              {longProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  locale={locale}
                  onExpand={openProject}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="preview-section" aria-labelledby="preview-about-title">
          <div className="preview-wrap preview-about-layout">
            <div className="preview-about-copy">
              <p className="preview-eyebrow">{content.about.roleBadge}</p>
              <h2 id="preview-about-title">{content.about.heading}</h2>
              <p className="preview-copy preview-copy--lead">{content.about.bio}</p>
              <p className="preview-copy">{content.about.bioExtra}</p>
            </div>

            <div className="preview-about-details">
              <div className="preview-tools">
                <h3>{content.about.toolsAriaLabel}</h3>
                <div className="preview-tools__list">
                  {content.about.tools.map((tool) => (
                    <div className="preview-tool" key={tool.id}>
                      <img src={tool.iconSrc} alt={tool.iconAlt} loading="lazy" />
                      <div>
                        <span>{tool.vendor}</span>
                        <strong>{tool.name}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <dl className="preview-meta">
                {content.about.meta.map((item) => (
                  <div key={item.id}>
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="preview-section preview-contact"
          aria-labelledby="preview-contact-title"
        >
          <div className="preview-wrap">
            <div className="preview-contact__intro">
              <p className="preview-eyebrow">{content.kickerRole}</p>
              <h2 id="preview-contact-title">{content.contact.heading}</h2>
              <p>{content.contact.intro}</p>
            </div>

            <div className="preview-contact__links">
              {content.contact.channels.map((channel) => {
                if (!channel.href) return null;

                const external = channel.href.startsWith('https://');
                return (
                  <a
                    className="preview-contact-link"
                    href={channel.href}
                    key={channel.id}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                  >
                    <span>{channel.label.split(' · ')[0]}</span>
                    <strong>{channel.displayValue}</strong>
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                );
              })}
            </div>

            <PreviewFooter content={content} />
          </div>
        </section>
      </main>

      {activeProject && (
        <PreviewVideoDialog
          project={activeProject}
          closeLabel={content.cinemaModalUI.closeAriaLabel}
          onClose={closeProject}
        />
      )}
    </div>
  );
}

function PreviewHeader({ content, locale, onToggleLocale }: PreviewHeaderProps) {
  const nextLocale: Locale = locale === 'en-US' ? 'pt-BR' : 'en-US';
  const shortCode = locale === 'en-US' ? 'EN' : 'BR';
  const flagSrc = locale === 'en-US' ? '/assets/language-us.png' : '/assets/language-br.png';

  return (
    <header className="preview-header">
      <div className="preview-wrap preview-header__inner">
        <a
          className="preview-brand"
          href="#home"
          aria-label={
            locale === 'en-US'
              ? `${content.fullHandle}, home`
              : `${content.fullHandle}, início`
          }
        >
          {content.fullHandle}
          <span aria-hidden="true">.</span>
        </a>

        <nav
          className="preview-nav"
          aria-label={locale === 'en-US' ? 'Main navigation' : 'Navegação principal'}
        >
          {content.navItems.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="preview-header__actions">
          <button
            className="preview-language"
            type="button"
            onClick={() => onToggleLocale(nextLocale)}
            aria-label={content.languageToggleAriaLabel}
            title={content.languageToggleAriaLabel}
          >
            <span>{shortCode}</span>
            <img src={flagSrc} alt="" aria-hidden="true" />
          </button>
          <a className="preview-header__contact" href="#contact">
            {content.headerContactLabel}
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}

function ProjectCard({ project, locale, onExpand }: ProjectCardProps) {
  const expandLabel =
    locale === 'en-US' ? `Expand ${project.title}` : `Expandir ${project.title}`;
  const isShort = project.sectionId === 'short';

  return (
    <article className={`preview-project${isShort ? ' preview-project--short' : ''}`}>
      <div className="preview-project__heading">
        <div>
          <p className="preview-eyebrow">
            {project.formatBadge} <span aria-hidden="true">/</span> {project.formatDetails}
          </p>
          <h3>{project.title}</h3>
          <p className="preview-project__channel">{project.channelName}</p>
        </div>
        <button
          className="preview-expand"
          type="button"
          aria-label={expandLabel}
          title={expandLabel}
          onClick={() => onExpand(project)}
        >
          <Maximize2 aria-hidden="true" />
        </button>
      </div>
      <div className="preview-project__media">
        <img
          src={project.thumbnailSrc}
          alt={`${project.title} — ${project.channelName}`}
          loading="lazy"
          decoding="async"
        />
      </div>
    </article>
  );
}

function PreviewFooter({ content }: { content: PortfolioContent }) {
  return (
    <footer className="preview-footer">
      <a href="#home" className="preview-footer__brand">
        {content.fullHandle}
        <span aria-hidden="true">.</span>
      </a>
      <nav aria-label={content.locale === 'en-US' ? 'Footer navigation' : 'Navegação do rodapé'}>
        {content.footerLinks.map((link) => (
          <a href={link.href} key={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <p>© {new Date().getFullYear()} {content.fullHandle}</p>
    </footer>
  );
}

function PreviewVideoDialog({
  project,
  closeLabel,
  onClose,
}: {
  project: VideoProject;
  closeLabel: string;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const isVertical = project.aspectRatio === '9:16';

  useEffect(() => {
    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), iframe'
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [onClose]);

  return (
    <div
      className="preview-dialog"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className={`preview-dialog__panel${isVertical ? ' preview-dialog__panel--vertical' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="preview-dialog-title"
        ref={dialogRef}
      >
        <header className="preview-dialog__header">
          <div>
            <p className="preview-eyebrow">
              {project.formatBadge} <span aria-hidden="true">/</span> {project.channelName}
            </p>
            <h2 id="preview-dialog-title">{project.title}</h2>
          </div>
          <button
            className="preview-expand preview-dialog__close"
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
          >
            <X aria-hidden="true" />
          </button>
        </header>
        <div className="preview-dialog__media">
          <iframe
            src={buildYoutubeEmbedUrl(project.youtubeId, true, project.startSeconds)}
            title={`${project.formatBadge} — ${project.title}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </section>
    </div>
  );
}
