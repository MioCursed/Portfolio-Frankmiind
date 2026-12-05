import { useState } from 'react';
import { PortfolioContent, VideoProject } from '../data/portfolioData';
import { Panel, PanelHeading } from './Layout';
import { buildYoutubeEmbedUrl, buildYoutubeThumbnailUrl } from '../utils/portfolioUtils';

interface VideoThumbnailPlayerProps {
  project: VideoProject;
  aspectClassName: string;
}

function VideoThumbnailPlayer({ project, aspectClassName }: VideoThumbnailPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [thumbStage, setThumbStage] = useState<'local' | 'yt' | 'fallback'>('local');

  const isVertical = project.aspectRatio === '9:16';

  const resolvedThumbSrc =
    thumbStage === 'local'
      ? project.thumbnailSrc
      : buildYoutubeThumbnailUrl(
          project.youtubeId,
          isVertical ? 'oar2' : 'maxresdefault'
        );

  return (
    <div
      className={`relative w-full ${aspectClassName} overflow-hidden bg-chrome`}
    >
      {!isPlaying ? (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          aria-label={`Play ${project.title} inline`}
          className="group relative w-full h-full block text-left cursor-pointer overflow-hidden transition-transform duration-150 ease-out active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          {thumbStage !== 'fallback' ? (
            <img
              src={resolvedThumbSrc}
              width={isVertical ? 1080 : 1280}
              height={isVertical ? 1920 : 720}
              alt={`Thumbnail preview for ${project.title}`}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() =>
                setThumbStage((prev) => (prev === 'local' ? 'yt' : 'fallback'))
              }
              className="relative z-10 h-full w-full object-cover object-center will-change-transform transition-transform duration-250 ease-out [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.02]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-chrome p-6 text-center">
              <span className="font-display text-lg font-bold text-ink-display">
                {project.title}
              </span>
              <span className="text-xs text-ink-muted mt-1">{project.channelName}</span>
            </div>
          )}

          {/* A light veil keeps the thumbnail legible while preserving its artwork. */}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-20 bg-canvas-deep/5 transition-colors duration-200 group-hover:bg-canvas-deep/15"
          />
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 z-30 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[3px] border-white bg-black/70 transition-transform duration-150 ease-out group-hover:scale-110"
          >
            <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-white">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </button>
      ) : (
        <iframe
          src={buildYoutubeEmbedUrl(project.youtubeId, true, project.startSeconds)}
          title={`${project.formatBadge} — ${project.title}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="relative z-10 w-full h-full border-0"
        />
      )}
    </div>
  );
}

interface VideoCaptionProps {
  project: VideoProject;
}

function VideoCaption({ project }: VideoCaptionProps) {
  return (
    <figcaption className="pt-3 text-[14px] sm:text-[15px]">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0">
        <span className="font-semibold text-white truncate">{project.title}</span>
        <span aria-hidden="true" className="text-ink-muted">
          ·
        </span>
        <a
          href={project.channelUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-ink-muted hover:text-white underline-offset-4 hover:underline transition-colors duration-150 shrink-0"
        >
          {project.channelName}
        </a>
      </div>
    </figcaption>
  );
}

interface SectionProps {
  content: PortfolioContent;
  projects: VideoProject[];
}

export function LongFormSection({ content, projects }: SectionProps) {
  if (projects.length === 0) {
    return null;
  }
  const [featured, ...rest] = projects;

  return (
    <Panel
      id="long"
      labelledBy="long-heading"
      widthClassName="max-w-[860px]"
      className="p-5 sm:p-9"
    >
      <PanelHeading id="long-heading" text={content.longFormUI.heading} />

      <figure className="m-0 mt-7 sm:mt-10">
        <VideoThumbnailPlayer project={featured} aspectClassName="aspect-video" />
        <VideoCaption project={featured} />
      </figure>

      {rest.length > 0 && (
        <div className="mt-7 grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-6">
          {rest.map((project) => (
            <figure key={project.id} className="m-0 min-w-0">
              <VideoThumbnailPlayer project={project} aspectClassName="aspect-video" />
              <VideoCaption project={project} />
            </figure>
          ))}
        </div>
      )}
    </Panel>
  );
}

export function ShortFormSection({ content, projects }: SectionProps) {
  if (projects.length === 0) {
    return null;
  }

  return (
    <Panel
      id="short"
      labelledBy="short-heading"
      widthClassName="max-w-[720px]"
      className="p-5 sm:p-9"
    >
      <PanelHeading id="short-heading" text={content.shortFormUI.heading} />

      <div className="mt-7 sm:mt-10 flex flex-wrap justify-center gap-6">
        {projects.map((project) => (
          <figure key={project.id} className="m-0 w-full max-w-[300px]">
            <VideoThumbnailPlayer project={project} aspectClassName="aspect-[9/16]" />
            <VideoCaption project={project} />
          </figure>
        ))}
      </div>
    </Panel>
  );
}
