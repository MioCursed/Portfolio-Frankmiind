import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { PortfolioContent } from '../data/portfolioData';
import { formatCopyFeedback } from '../utils/portfolioUtils';
import { Panel, PanelHeading } from './Layout';

async function copyTextToClipboard(value: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // Fall through to the execCommand fallback.
    }
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    textarea.remove();
    return ok;
  } catch {
    return false;
  }
}

interface ContactSectionProps {
  content: PortfolioContent;
}

export function ContactSection({ content }: ContactSectionProps) {
  const { contact } = content;
  const [copyStatus, setCopyStatus] = useState('');
  const [copiedId, setCopiedId] = useState<'discord' | 'email' | null>(null);

  const handleCopy = async (channelId: 'discord' | 'email', value: string) => {
    const ok = await copyTextToClipboard(value);
    setCopyStatus(formatCopyFeedback(channelId, value, ok));
    if (ok) {
      setCopiedId(channelId);
      window.setTimeout(() => setCopiedId((c) => (c === channelId ? null : c)), 2400);
    }
  };

  const copyable = contact.channels.filter(
    (c): c is typeof c & { id: 'discord' | 'email'; copyValue: string } =>
      (c.id === 'discord' || c.id === 'email') && Boolean(c.copyValue)
  );

  return (
    <Panel id="contact" labelledBy="contact-heading" widthClassName="max-w-[640px]" className="p-6 sm:p-10 text-center">
      <PanelHeading id="contact-heading" text={contact.heading} />
      <p className="mx-auto mt-5 max-w-[44ch] text-[16px] sm:text-[18px] font-semibold text-white">
        {contact.intro}
      </p>

      {/* Big pill buttons, like the Carrd page */}
      <ul className="mt-8 flex flex-wrap justify-center gap-3">
        {contact.channels.map((channel) => (
          <li key={channel.id}>
            <a
              href={channel.href}
              target={channel.id === 'email' ? undefined : '_blank'}
              rel={channel.id === 'email' ? undefined : 'noopener noreferrer'}
              className="inline-flex min-h-[54px] min-w-[150px] items-center justify-center rounded-full border-[3px] border-black bg-[#3d3d3d] px-7 text-[20px] sm:text-[22px] font-semibold text-white outline outline-0 outline-white transition-[background-color,color,transform] duration-150 ease-out hover:bg-white hover:text-black active:scale-[0.97]"
            >
              {channel.buttonLabel}
            </a>
          </li>
        ))}
      </ul>

      {/* Copy handles directly */}
      <div className="mt-7 flex flex-col items-center gap-2">
        {copyable.map((channel) => (
          <button
            key={channel.id}
            type="button"
            onClick={() => handleCopy(channel.id, channel.copyValue)}
            aria-label={`${channel.actionHint}: ${channel.displayValue}`}
            className="group inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[15px] sm:text-[16px] text-ink-secondary hover:text-white transition-colors duration-150 cursor-pointer"
          >
            <span className="text-ink-muted">{channel.copyPrefix}</span>
            <span className="font-semibold text-white break-all">{channel.displayValue}</span>
            {copiedId === channel.id ? (
              <Check className="h-4 w-4 text-status-success" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4 text-ink-muted group-hover:text-white" aria-hidden="true" />
            )}
          </button>
        ))}
      </div>

      <p role="status" aria-live="polite" className="mt-3 min-h-[1.5em] text-[14px] text-status-success">
        {copyStatus}
      </p>
    </Panel>
  );
}
