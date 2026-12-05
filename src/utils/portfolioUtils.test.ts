import { existsSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import {
  buildYoutubeEmbedUrl,
  buildYoutubeThumbnailUrl,
  findProjectById,
  formatLocalTime,
  formatCopyFeedback,
} from './portfolioUtils';

test('portrait asset exists in public assets', () => {
  assert.equal(PORTFOLIO_DATA.about.avatarSrc, '/assets/frankmiind-profile.jpg');
  assert.ok(existsSync(new URL('../../public/assets/frankmiind-profile.jpg', import.meta.url)));
});

test('portfolio is English-only and lists Long-Form before Shorts', () => {
  assert.equal(PORTFOLIO_DATA.locale, 'en-US');
  const json = JSON.stringify(PORTFOLIO_DATA);
  assert.doesNotMatch(json, /[ãõçáéíóú]|Brasília|Brasil|Sobre mim|Contato/i);
  const footerHrefs = PORTFOLIO_DATA.footerLinks.map((n) => n.href);
  assert.ok(footerHrefs.indexOf('#long') < footerHrefs.indexOf('#short'));
  assert.equal(PORTFOLIO_DATA.heroPrimaryCta.href, '#long');
});

test('client list has a name, channel link and subscriber count for each client', () => {
  assert.ok(PORTFOLIO_DATA.about.clients.length > 0);
  for (const client of PORTFOLIO_DATA.about.clients) {
    assert.ok(client.name);
    assert.match(client.channelUrl, /^https:\/\/www\.youtube\.com\/@/);
    assert.match(client.subscribers, /^\d+(\.\d+)?[KM]?$/);
  }
});

test('portfolio data includes 9:16 Short-Form, both Long-Form videos (KamPlays & Fleexi), human-written copy, and removes Mio video', () => {
  assert.equal(PORTFOLIO_DATA.brandName, 'Frank');
  assert.equal(PORTFOLIO_DATA.fullHandle, 'FrankMiind');

  const shortProject = findProjectById('short');
  assert.ok(shortProject, 'Short-Form project must exist');
  assert.equal(shortProject.youtubeId, 'Q4cHxJKnKKM');
  assert.equal(shortProject.sectionId, 'short');
  assert.equal(shortProject.aspectRatio, '9:16');

  const heroKamPlaysProject = findProjectById('long-kamplays-eras');
  assert.ok(heroKamPlaysProject, 'Featured KamPlays video must exist');
  assert.equal(heroKamPlaysProject.youtubeId, 'DLqeGHPN4PE');
  assert.equal(heroKamPlaysProject.sectionId, 'long');
  assert.equal(
    PORTFOLIO_DATA.projects.find((p) => p.sectionId === 'long')?.id,
    'long-kamplays-eras',
    'Featured video is shown first in Long-Form'
  );
  assert.equal(heroKamPlaysProject.watchUrl, 'https://www.youtube.com/watch?v=DLqeGHPN4PE&t=24s');
  assert.equal(heroKamPlaysProject.startSeconds, 24);

  const kamPlaysProject = findProjectById('long-kamplays');
  assert.ok(kamPlaysProject, 'KamPlays Long-Form project must exist');
  assert.equal(kamPlaysProject.youtubeId, 'heOCZPs-egM');
  assert.equal(kamPlaysProject.sectionId, 'long');
  assert.equal(kamPlaysProject.watchUrl, 'https://www.youtube.com/watch?v=heOCZPs-egM');
  assert.equal(kamPlaysProject.channelName, 'KamPlays');
  assert.equal(kamPlaysProject.aspectRatio, '16:9');

  const fleexiProject = findProjectById('long-fleexi');
  assert.ok(fleexiProject, 'Fleexi Long-Form project must exist');
  assert.equal(fleexiProject.youtubeId, 'UNJOhMmQK9o');
  assert.equal(fleexiProject.channelName, 'Fleexi');
  assert.equal(fleexiProject.aspectRatio, '16:9');

  const removedMioVideo = PORTFOLIO_DATA.projects.find((p) => p.youtubeId === 'CRvtg6e2aKE');
  assert.equal(removedMioVideo, undefined, 'Mio video must be completely removed');

  assert.match(PORTFOLIO_DATA.about.bio.join(' '), /gaming YouTubers/);
  assert.match(PORTFOLIO_DATA.about.bio.join(' '), /1 year of experience editing videos for YouTubers/);

  assert.deepEqual(
    PORTFOLIO_DATA.about.meta.map((m) => ({ label: m.label, value: m.value })),
    [
      { label: 'Delivery', value: '1 to 2 days' },
      { label: 'Payment', value: 'Wise' },
    ]
  );

  assert.equal(PORTFOLIO_DATA.about.tools.length, 2);
  assert.deepEqual(
    PORTFOLIO_DATA.about.tools.map((t) => ({ name: t.name, iconSrc: t.iconSrc })),
    [
      { name: 'Premiere Pro', iconSrc: '/assets/premiere-pro-icon.png' },
      { name: 'After Effects', iconSrc: '/assets/after-effects-icon.png' },
    ]
  );
  assert.ok(existsSync(new URL('../../public/assets/premiere-pro-icon.png', import.meta.url)));
  assert.ok(existsSync(new URL('../../public/assets/after-effects-icon.png', import.meta.url)));

  const discord = PORTFOLIO_DATA.contact.channels.find((c) => c.id === 'discord');
  assert.ok(discord);
  assert.equal(discord.displayValue, 'frankmiind');
  assert.equal(discord.copyValue, 'frankmiind');
  assert.equal(discord.href, 'https://discord.com/users/1310385192732463126');

  const twitter = PORTFOLIO_DATA.contact.channels.find((c) => c.id === 'twitter');
  assert.ok(twitter);
  assert.equal(twitter.href, 'https://x.com/FrankMiind');

  const email = PORTFOLIO_DATA.contact.channels.find((c) => c.id === 'email');
  assert.ok(email);
  assert.equal(email.copyValue, 'frankcontactofficial@gmail.com');
  assert.equal(email.href, 'mailto:frankcontactofficial@gmail.com');
});

test('buildYoutubeEmbedUrl and buildYoutubeThumbnailUrl generate valid URLs', () => {
  const url = buildYoutubeEmbedUrl('Q4cHxJKnKKM', false);
  assert.equal(
    url,
    'https://www.youtube-nocookie.com/embed/Q4cHxJKnKKM?rel=0&loop=0&controls=1&cc_load_policy=0&autoplay=0'
  );

  const autoplayUrl = buildYoutubeEmbedUrl('vJFt1ySW4yQ', true);
  assert.match(autoplayUrl, /autoplay=1/);

  const timestampedUrl = buildYoutubeEmbedUrl('DLqeGHPN4PE', true, 24);
  assert.match(timestampedUrl, /start=24/);

  const thumbUrl = buildYoutubeThumbnailUrl('vJFt1ySW4yQ', 'hqdefault');
  assert.equal(thumbUrl, 'https://i.ytimg.com/vi/vJFt1ySW4yQ/hqdefault.jpg');
});

test('formatLocalTime formats UTC timestamp into America/Sao_Paulo 24h clock', () => {
  const sample = new Date('2026-10-23T15:05:09.000Z');
  assert.equal(formatLocalTime(sample), '12:05:09');
});

test('formatCopyFeedback returns clear accessible status strings', () => {
  assert.equal(
    formatCopyFeedback('discord', 'frankmiind', true),
    'Discord username "frankmiind" copied to clipboard!'
  );
  assert.equal(
    formatCopyFeedback('email', 'frankcontactofficial@gmail.com', false),
    'Email address: frankcontactofficial@gmail.com'
  );
});
