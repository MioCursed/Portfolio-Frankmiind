// The portfolio is English-only on purpose: clients should see a professional,
// international editor, so there is no translation toggle and no Portuguese copy.
export type Locale = 'en-US';

export interface VideoProject {
  id: 'hero-kamplays' | 'short' | 'long-kamplays' | 'long-fleexi';
  sectionId: 'hero' | 'short' | 'long';
  aspectRatio: '9:16' | '16:9';
  formatBadge: string;
  title: string;
  channelName: string;
  channelUrl: string;
  youtubeId: string;
  watchUrl: string;
  thumbnailSrc: string;
  startSeconds?: number;
}

export interface SoftwareTool {
  id: string;
  vendor: string;
  name: string;
  iconSrc: string;
  iconAlt: string;
}

export interface AboutMetaItem {
  id: 'delivery' | 'payment';
  label: string;
  value: string;
}

export interface Client {
  id: string;
  name: string;
  channelUrl: string;
  /** Rounded public subscriber count, e.g. "237K". Update it from time to time. */
  subscribers: string;
}

export interface ContactChannel {
  id: 'discord' | 'email' | 'twitter';
  label: string;
  actionHint: string;
  displayValue: string;
  copyValue?: string;
  href?: string;
  secondaryLinkLabel?: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface PortfolioContent {
  locale: Locale;
  brandName: string;
  fullHandle: string;
  kickerRole: string;
  heroHeadlinePrefix: string;
  heroHeadlineHighlight: string;
  heroHeadlineSuffix: string;
  heroPrimaryCta: NavItem;
  heroSecondaryCta: NavItem;
  heroFeaturedBadge: string;
  headerContactLabel: string;
  navItems: NavItem[];
  footerLinks: NavItem[];
  backToTopLabel: string;
  longFormUI: {
    heading: string;
  };
  shortFormUI: {
    heading: string;
  };
  cinemaModalUI: {
    closeAriaLabel: string;
  };
  projects: VideoProject[];
  about: {
    heading: string;
    roleBadge: string;
    avatarSrc: string;
    avatarAlt: string;
    bio: string;
    clientsHeading: string;
    clients: Client[];
    toolsAriaLabel: string;
    tools: SoftwareTool[];
    meta: AboutMetaItem[];
    localTimeLabel: string;
  };
  contact: {
    heading: string;
    intro: string;
    copyLabel: string;
    copiedLabel: string;
    channels: ContactChannel[];
  };
}

export const PORTFOLIO_DATA: PortfolioContent = {
  locale: 'en-US',
  brandName: 'Frank',
  fullHandle: 'FrankMiind',
  kickerRole: 'Video Editor',
  heroHeadlinePrefix: 'I edit ',
  heroHeadlineHighlight: 'Roblox & gaming',
  heroHeadlineSuffix: ' videos for YouTubers',
  heroPrimaryCta: { label: 'Watch my work', href: '#long' },
  heroSecondaryCta: { label: "Let's work together", href: '#contact' },
  heroFeaturedBadge: 'Featured edit',
  headerContactLabel: 'Contact',
  navItems: [
    { label: 'Long-Form', href: '#long' },
    { label: 'Shorts', href: '#short' },
    { label: 'About', href: '#about' },
  ],
  footerLinks: [
    { label: 'Home', href: '#home' },
    { label: 'Long-Form', href: '#long' },
    { label: 'Shorts', href: '#short' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
  backToTopLabel: 'Back to top',
  longFormUI: {
    heading: 'Long-Form.',
  },
  shortFormUI: {
    heading: 'Shorts.',
  },
  cinemaModalUI: {
    closeAriaLabel: 'Close video',
  },
  projects: [
    {
      id: 'hero-kamplays',
      sectionId: 'hero',
      aspectRatio: '16:9',
      formatBadge: 'YouTube Video',
      title: 'Every Era of Roblox Flight Simulators',
      channelName: 'KamPlays',
      channelUrl: 'https://www.youtube.com/@KamPlays',
      youtubeId: 'DLqeGHPN4PE',
      watchUrl: 'https://www.youtube.com/watch?v=DLqeGHPN4PE&t=24s',
      thumbnailSrc: '/assets/dlqeghpn4pe-thumb.jpg',
      startSeconds: 24,
    },
    {
      id: 'long-kamplays',
      sectionId: 'long',
      aspectRatio: '16:9',
      formatBadge: 'YouTube Video',
      title: 'I Tested FLIGHT SIMULATORS With 0 Players.. (Roblox)',
      channelName: 'KamPlays',
      channelUrl: 'https://www.youtube.com/@KamPlays',
      youtubeId: 'heOCZPs-egM',
      watchUrl: 'https://www.youtube.com/watch?v=heOCZPs-egM',
      thumbnailSrc: '/assets/heoczps-egm-thumb.jpg',
    },
    {
      id: 'long-fleexi',
      sectionId: 'long',
      aspectRatio: '16:9',
      formatBadge: 'YouTube Video',
      title: 'Getting EVERY Axe in Lumber Tycoon 2',
      channelName: 'Fleexi',
      channelUrl: 'https://www.youtube.com/@fleexi2',
      youtubeId: 'UNJOhMmQK9o',
      watchUrl: 'https://www.youtube.com/watch?v=UNJOhMmQK9o',
      thumbnailSrc: '/assets/thumb-fleexi.jpg',
    },
    {
      id: 'short',
      sectionId: 'short',
      aspectRatio: '9:16',
      formatBadge: 'YouTube Shorts',
      title: 'cweamcat',
      channelName: '@frankmiind',
      channelUrl: 'https://www.youtube.com/@frankmiind',
      youtubeId: 'Q4cHxJKnKKM',
      watchUrl: 'https://www.youtube.com/shorts/Q4cHxJKnKKM',
      thumbnailSrc: '/assets/short-thumb.jpg',
    },
  ],
  about: {
    heading: 'About Me.',
    roleBadge: 'Video Editor',
    avatarSrc: '/assets/frankmiind-profile.jpg',
    avatarAlt: 'Frank (FrankMiind) portrait',
    bio: "I'm Frank, a video editor for gaming YouTubers. I focus on tight pacing, clean captions and sound design that keeps viewers watching until the end.",
    clientsHeading: 'Clients',
    // Subscriber counts checked on 2026-12-05 (rounded, as YouTube shows them).
    clients: [
      {
        id: 'kamplays',
        name: 'KamPlays',
        channelUrl: 'https://www.youtube.com/@KamPlays',
        subscribers: '237K',
      },
      {
        id: 'fleexi',
        name: 'Fleexi',
        channelUrl: 'https://www.youtube.com/@fleexi2',
        subscribers: '33.6K',
      },
    ],
    toolsAriaLabel: 'Editing software I use',
    tools: [
      {
        id: 'premiere-pro',
        vendor: 'Adobe',
        name: 'Premiere Pro',
        iconSrc: '/assets/premiere-pro-icon.png',
        iconAlt: 'Adobe Premiere Pro icon',
      },
      {
        id: 'after-effects',
        vendor: 'Adobe',
        name: 'After Effects',
        iconSrc: '/assets/after-effects-icon.png',
        iconAlt: 'Adobe After Effects icon',
      },
    ],
    meta: [
      { id: 'delivery', label: 'Delivery', value: '1 to 2 days' },
      { id: 'payment', label: 'Payment', value: 'Wise' },
    ],
    localTimeLabel: 'My time (UTC−3)',
  },
  contact: {
    heading: "Let's work together.",
    intro: 'Send me a message and tell me about your next video.',
    copyLabel: 'Copy',
    copiedLabel: 'Copied',
    channels: [
      {
        id: 'discord',
        label: 'Discord · click to copy username',
        actionHint: 'Copy username',
        displayValue: 'frankmiind',
        copyValue: 'frankmiind',
        href: 'https://discord.com/users/1310385192732463126',
        secondaryLinkLabel: 'Open Discord profile',
      },
      {
        id: 'twitter',
        label: 'Twitter / X · open profile',
        actionHint: 'Visit @FrankMiind',
        displayValue: '@FrankMiind',
        href: 'https://x.com/FrankMiind',
      },
      {
        id: 'email',
        label: 'Email · click to copy address',
        actionHint: 'Copy email',
        displayValue: 'frankcontactofficial@gmail.com',
        copyValue: 'frankcontactofficial@gmail.com',
        href: 'mailto:frankcontactofficial@gmail.com',
        secondaryLinkLabel: 'Send email',
      },
    ],
  },
};

export function getPortfolioData(): PortfolioContent {
  return PORTFOLIO_DATA;
}
