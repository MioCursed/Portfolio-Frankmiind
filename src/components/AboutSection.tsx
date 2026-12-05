import { useEffect, useState } from 'react';
import { PortfolioContent } from '../data/portfolioData';
import { formatLocalTime } from '../utils/portfolioUtils';
import { Panel, PanelHeading } from './Layout';

interface AboutSectionProps {
  content: PortfolioContent;
}

export function AboutSection({ content }: AboutSectionProps) {
  const { about } = content;
  const [localTime, setLocalTime] = useState<string>(() => formatLocalTime());

  useEffect(() => {
    const timer = window.setInterval(() => setLocalTime(formatLocalTime()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const facts = [
    ...about.meta.map((item) => ({ id: item.id, label: item.label, value: item.value })),
    { id: 'time', label: about.localTimeLabel, value: localTime },
  ];

  return (
    <Panel id="about" labelledBy="about-heading" widthClassName="max-w-[720px]" className="p-6 sm:p-10">
      <PanelHeading id="about-heading" text={about.heading} />

      <div className="mx-auto mt-7 max-w-[54ch] space-y-1 text-center text-[16px] sm:text-[18px] leading-[1.6] text-ink-secondary">
        {about.bio.map((line, index) => (
          <p key={line} className={index === 0 ? 'font-semibold text-white' : 'text-white'}>
            {line}
          </p>
        ))}
      </div>

      {about.clients.length > 0 && (
        <div className="mt-9">
          <h3 className="text-center text-[13px] font-bold uppercase tracking-[0.14em] text-ink-muted">
            {about.clientsHeading}
          </h3>
          <ul className="mx-auto mt-3 max-w-[460px] border-t border-white/25">
            {about.clients.map((client) => (
              <li key={client.id} className="border-b border-white/25">
                <a
                  href={client.channelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-3"
                >
                  <span className="text-[17px] sm:text-[19px] font-bold text-white underline-offset-4 group-hover:underline">
                    {client.name}
                  </span>
                  <span className="whitespace-nowrap text-[14px] sm:text-[15px] text-ink-secondary">
                    <span className="font-semibold tabular-nums text-white">{client.subscribers}</span>{' '}
                    subscribers
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <ul aria-label={about.toolsAriaLabel} className="mt-9 flex flex-wrap justify-center gap-3">
        {about.tools.map((tool) => (
          <li
            key={tool.id}
            className="flex h-[56px] items-center gap-3 rounded-[14px] border-2 border-white/80 bg-black pl-2.5 pr-5"
          >
            <img
              src={tool.iconSrc}
              width={36}
              height={36}
              loading="lazy"
              decoding="async"
              alt={tool.iconAlt}
              className="block h-9 w-9 shrink-0 rounded-[8px] object-cover"
            />
            <span className="flex flex-col leading-tight text-left">
              <span className="text-[11px] font-medium text-ink-muted">{tool.vendor}</span>
              <span className="text-[15px] font-bold text-white">{tool.name}</span>
            </span>
          </li>
        ))}
      </ul>

      <dl className="mt-7 grid grid-cols-3 gap-2 text-center">
        {facts.map((fact) => (
          <div key={fact.id} className="min-w-0">
            <dt className="text-[12px] sm:text-[13px] text-ink-muted">{fact.label}</dt>
            <dd className="mt-1 text-[15px] sm:text-[18px] font-bold tabular-nums text-white">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </Panel>
  );
}
