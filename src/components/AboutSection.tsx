import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Clock3, Timer, Wallet } from 'lucide-react';
import { PortfolioContent } from '../data/portfolioData';
import { SECTION_REVEAL, VIEWPORT_ONCE } from '../utils/motionConfig';
import { formatLocalTime } from '../utils/portfolioUtils';

interface AboutSectionProps {
  content: PortfolioContent;
}

export function AboutSection({ content }: AboutSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [localTime, setLocalTime] = useState<string>(() => formatLocalTime());
  const [avatarError, setAvatarError] = useState(false);

  useEffect(() => {
    const update = () => setLocalTime(formatLocalTime());
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-16 sm:py-20 lg:py-[108px] bg-canvas-alt border-t border-line-subtle"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={SECTION_REVEAL}
        className="w-[min(1200px,calc(100%-34px))] sm:w-[min(1200px,calc(100%-72px))] xl:w-[min(1200px,calc(100%-104px))] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-9 sm:gap-11 lg:gap-[clamp(38px,5vw,82px)] items-stretch"
      >
        {/* Left Column: Signature Portrait Frame with edge-to-edge circular avatar */}
        <div className="border border-line bg-surface p-2.5 rounded-[20px] sm:rounded-[24px] flex items-stretch min-w-0 shadow-[0_14px_36px_rgba(20,20,20,0.4)]">
          <div className="relative w-full min-h-[320px] sm:min-h-[380px] lg:min-h-[460px] rounded-[14px] sm:rounded-[16px] bg-chrome overflow-hidden flex flex-col items-center justify-center p-8 text-center">
            {/* Subtle isometric grid behind the portrait. */}
            <svg
              aria-hidden="true"
              className="absolute inset-0 w-full h-full text-ink-muted opacity-[0.10] pointer-events-none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern
                  id="frank-iso-grid"
                  width="96"
                  height="56"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M48 0L96 28L48 56L0 28Z M48 0V56"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#frank-iso-grid)" />
            </svg>

            <div className="relative z-10 flex flex-col items-center">
              {/* Avatar filling the entire circular div edge-to-edge (+20% larger) */}
              <div className="w-[173px] h-[173px] sm:w-[212px] sm:h-[212px] rounded-full overflow-hidden bg-surface-elevated ring-1 ring-line shadow-xl">
                {!avatarError ? (
                  <img
                    src={content.about.avatarSrc}
                    width={212}
                    height={212}
                    loading="lazy"
                    decoding="async"
                    alt={content.about.avatarAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarError(true)}
                    className="w-full h-full rounded-full object-cover object-center block"
                  />
                ) : (
                  <div className="w-full h-full rounded-full bg-surface-elevated flex items-center justify-center font-display text-3xl font-extrabold text-ink-display">
                    FM
                  </div>
                )}
              </div>

              <p className="font-display text-[28px] sm:text-[32px] font-extrabold tracking-[-0.04em] text-ink-display mt-6 leading-none">
                {content.brandName}
              </p>
              <p className="text-[14px] sm:text-[15px] text-ink-muted mt-2">
                <span>@{content.fullHandle}</span>
                <span aria-hidden="true" className="mx-2 text-ink-muted">
                  ·
                </span>
                <span className="text-editorial-gold font-semibold">{content.about.roleBadge}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Bio, Adobe Software Toolset, and Live Metadata */}
        <div className="flex flex-col justify-center min-w-0">
          <h2
            id="about-heading"
            className="font-display text-[clamp(38px,5.2vw,80px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink-display mb-5 text-balance"
          >
            {content.about.heading.endsWith('.') ? (
              <>
                {content.about.heading.slice(0, -1)}
                <span className="text-accent">.</span>
              </>
            ) : (
              content.about.heading
            )}
          </h2>

          <div className="space-y-3 text-[16px] sm:text-[18px] leading-[1.65] text-ink-secondary max-w-[54ch]">
            <p className="text-ink font-medium">{content.about.bio}</p>
          </div>

          {/* Client list: channel name + subscriber count, as social proof. */}
          {content.about.clients.length > 0 && (
            <div className="mt-8">
              <h3 className="text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.08em] text-ink-muted mb-3">
                {content.about.clientsHeading}
              </h3>
              <ul className="border-t border-line-subtle">
                {content.about.clients.map((client) => (
                  <li key={client.id} className="border-b border-line-subtle">
                    <a
                      href={client.channelUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 py-3.5 transition-colors duration-150"
                    >
                      <span className="text-[17px] sm:text-[19px] font-bold tracking-[-0.02em] text-ink-display group-hover:text-accent-hover transition-colors duration-150">
                        {client.name}
                      </span>
                      <span className="text-[14px] sm:text-[15px] text-ink-secondary whitespace-nowrap">
                        <span className="font-semibold text-ink tabular-nums">{client.subscribers}</span>{' '}
                        subscribers
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Software Cards with Adobe icons */}
          <div
            aria-label={content.about.toolsAriaLabel}
            className="grid grid-cols-2 gap-3 sm:gap-4 mt-8"
          >
            {content.about.tools.map((tool) => (
              <ToolCard
                key={tool.id}
                vendor={tool.vendor}
                name={tool.name}
                iconSrc={tool.iconSrc}
                iconAlt={tool.iconAlt}
              />
            ))}
          </div>

          {/* Delivery, payment and live local time */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
            {content.about.meta.map((item) => (
              <div
                key={item.id}
                className="bg-surface border border-line p-4 sm:p-[19px_16px] rounded-[16px] min-w-0"
              >
                <span className="flex items-center gap-1.5 text-[13px] sm:text-[14px] text-ink-muted mb-1.5">
                  {item.id === 'delivery' ? (
                    <Timer className="w-3.5 h-3.5 text-editorial-gold shrink-0" aria-hidden="true" />
                  ) : (
                    <Wallet className="w-3.5 h-3.5 text-editorial-gold shrink-0" aria-hidden="true" />
                  )}
                  <span>{item.label}</span>
                </span>
                <span className="block text-[18px] sm:text-[20px] font-bold tracking-[-0.03em] leading-[1.25] text-ink-display">
                  {item.value}
                </span>
              </div>
            ))}

            <div className="bg-surface border border-line p-4 sm:p-[19px_16px] rounded-[16px] min-w-0">
              <span className="flex items-center gap-1.5 text-[13px] sm:text-[14px] text-ink-muted mb-1.5">
                <Clock3 className="w-3.5 h-3.5 text-editorial-gold shrink-0" aria-hidden="true" />
                <span>{content.about.localTimeLabel}</span>
              </span>
              <time
                id="local-time"
                className="block font-mono tabular-nums text-[18px] sm:text-[20px] font-semibold tracking-[-0.02em] leading-[1.25] text-ink-display whitespace-nowrap"
              >
                {localTime}
              </time>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

interface ToolCardProps {
  vendor: string;
  name: string;
  iconSrc: string;
  iconAlt: string;
}

function ToolCard({ vendor, name, iconSrc, iconAlt }: ToolCardProps) {
  const [iconFailed, setIconFailed] = useState(false);

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between sm:justify-start gap-3.5 sm:gap-4 p-4 sm:p-[18px] bg-transparent border border-line hover:border-line-strong rounded-[18px] min-h-[122px] sm:min-h-[112px] transition-[border-color,transform] duration-150 ease-out [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 min-w-0">
      {/* Transparent Adobe App Icon (-15% size, no background or frame border) */}
      <div className="w-[54px] h-[54px] sm:w-[68px] sm:h-[68px] shrink-0 flex items-center justify-center">
        {!iconFailed ? (
          <img
            src={iconSrc}
            width={512}
            height={512}
            alt={iconAlt}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setIconFailed(true)}
            className="w-full h-full object-contain block"
          />
        ) : (
          <div className="w-full h-full rounded-[12px] border border-line flex items-center justify-center font-display text-xl font-bold text-ink-display">
            {name
              .split(' ')
              .map((w) => w[0])
              .join('')}
          </div>
        )}
      </div>

      <div className="min-w-0 leading-[1.25]">
        <span className="block text-[12px] sm:text-[13px] text-ink-muted mb-1">
          {vendor}
        </span>
        <strong className="block text-[18px] sm:text-[22px] font-bold tracking-[-0.035em] text-ink-display break-words">
          {name}
        </strong>
      </div>
    </div>
  );
}
