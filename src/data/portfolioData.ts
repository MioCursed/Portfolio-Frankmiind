// The portfolio is English-only on purpose: clients should see a professional,
// international editor, so there is no translation toggle and no Portuguese copy.
export type Locale = 'en-US';

export interface VideoProject {
  id: 'long-kamplays-eras' | 'long-kamplays' | 'long-fleexi' | 'short';
  sectionId: 'short' | 'long';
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
  /** Text on the big pill button. */
  buttonLabel: string;
  href: string;
  actionHint: string;
  displayValue: string;
  copyValue?: string;
  /** Shown before the copyable handle, e.g. "Discord:". */
  copyPrefix?: string;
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
  heroTagline: string;
  heroPrimaryCta: NavItem;
  footerLinks: NavItem[];
  longFormUI: {
    heading: string;
  };
  shortFormUI: {
    heading: string;
  };
  projects: VideoProject[];
  about: {
    heading: string;
    roleBadge: string;
    avatarSrc: string;
    avatarAlt: string;
    bio: string[];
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
    channels: ContactChannel[];
  };
}

export const PORTFOLIO_DATA: PortfolioContent = {
  locale: 'en-US',
  brandName: 'Frank',
  fullHandle: 'FrankMiind',
  kickerRole: 'Video Editor',
  heroTagline: 'I edit Roblox & gaming videos for YouTubers.',
  heroPrimaryCta: { label: 'See Portfolio', href: '#long' },
  footerLinks: [
    { label: 'Home', href: '#home' },
    { label: 'Long', href: '#long' },
    { label: 'Short', href: '#short' },
    { label: 'About Me', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
  longFormUI: {
    heading: 'Long-Form',
  },
  shortFormUI: {
    heading: 'Short-Form',
  },
  projects: [
    {
      id: 'long-kamplays-eras',
      sectionId: 'long',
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
    heading: 'About Me',
    roleBadge: 'Video Editor',
    avatarSrc: '/assets/frankmiind-profile.jpg',
    avatarAlt: 'Frank (FrankMiind) portrait',
    bio: [
      "I'm Frank, a video editor for Roblox and gaming YouTubers.",
      "For the past year I've been editing long-form videos for KamPlays and Fleexi.",
      'I care about clean pacing, smooth flow and the small details that keep viewers watching until the end, and I turn feedback into better edits fast.',
    ],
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
    heading: "Let's work together",
    intro: 'Send me a message and tell me about your next video.',
    channels: [
      {
        id: 'twitter',
        buttonLabel: 'Twitter',
        href: 'https://x.com/FrankMiind',
        actionHint: 'Visit @FrankMiind',
        displayValue: '@FrankMiind',
      },
      {
        id: 'discord',
        buttonLabel: 'Discord',
        href: 'https://discord.com/users/1310385192732463126',
        actionHint: 'Copy Discord username',
        displayValue: 'frankmiind',
        copyValue: 'frankmiind',
        copyPrefix: 'Discord:',
      },
      {
        id: 'email',
        buttonLabel: 'Email',
        href: 'mailto:frankcontactofficial@gmail.com',
        actionHint: 'Copy email',
        displayValue: 'frankcontactofficial@gmail.com',
        copyValue: 'frankcontactofficial@gmail.com',
        copyPrefix: 'Email:',
      },
    ],
  },
};

export function getPortfolioData(): PortfolioContent {
  return PORTFOLIO_DATA;
}
