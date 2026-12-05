import { PORTFOLIO_DATA, VideoProject } from '../data/portfolioData';

const LOCAL_TIME_FORMATTER = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Sao_Paulo',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
});

export function formatLocalTime(date: Date = new Date()): string {
  return LOCAL_TIME_FORMATTER.format(date);
}

export function buildYoutubeEmbedUrl(
  youtubeId: string,
  autoplay: boolean = false,
  startSeconds?: number
): string {
  const cleanId = youtubeId.trim();
  const params = new URLSearchParams({
    rel: '0',
    loop: '0',
    controls: '1',
    cc_load_policy: '0',
    autoplay: autoplay ? '1' : '0',
  });
  if (startSeconds !== undefined) {
    params.set('start', String(startSeconds));
  }
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(cleanId)}?${params.toString()}`;
}

export function buildYoutubeThumbnailUrl(
  youtubeId: string,
  quality: 'maxresdefault' | 'hqdefault' | 'oar2' = 'hqdefault'
): string {
  const cleanId = youtubeId.trim();
  return `https://i.ytimg.com/vi/${encodeURIComponent(cleanId)}/${quality}.jpg`;
}

export function findProjectById(id: string): VideoProject | undefined {
  return PORTFOLIO_DATA.projects.find((project) => project.id === id);
}

export function formatCopyFeedback(
  channelId: 'discord' | 'email',
  value: string,
  succeeded: boolean
): string {
  if (!succeeded) {
    return channelId === 'discord'
      ? `Discord username: ${value}`
      : `Email address: ${value}`;
  }
  return channelId === 'discord'
    ? `Discord username "${value}" copied to clipboard!`
    : `Email "${value}" copied to clipboard!`;
}

export { PORTFOLIO_DATA };
