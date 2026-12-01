import { existsSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { getPortfolioData, PORTFOLIO_DATA } from '../data/portfolioData';
import {
  buildYoutubeEmbedUrl,
  buildYoutubeThumbnailUrl,
  findProjectById,
  formatBrasiliaTime,
  formatCopyFeedback,
} from './portfolioUtils';

test('both locales use the requested portrait asset from public assets', () => {
  const avatarSrc = '/assets/frankmiind-profile.jpg';

  assert.equal(getPortfolioData('en-US').about.avatarSrc, avatarSrc);
  assert.equal(getPortfolioData('pt-BR').about.avatarSrc, avatarSrc);
  assert.ok(existsSync(new URL('../../public/assets/frankmiind-profile.jpg', import.meta.url)));
});

test('portfolio data includes 9:16 Short-Form, both Long-Form videos (KamPlays & Fleexi), human-written copy, and removes Mio video', () => {
  assert.equal(PORTFOLIO_DATA.brandName, 'Frank');
  assert.equal(PORTFOLIO_DATA.fullHandle, 'FrankMiind');

  const shortProject = findProjectById('short');
  assert.ok(shortProject, 'Short-Form project must exist');
  assert.equal(shortProject.youtubeId, 'Q4cHxJKnKKM');
  assert.equal(shortProject.sectionId, 'short');
  assert.equal(shortProject.aspectRatio, '9:16');

  const heroKamPlaysProject = findProjectById('hero-kamplays');
  assert.ok(heroKamPlaysProject, 'Hero KamPlays project must exist for Home section');
  assert.equal(heroKamPlaysProject.youtubeId, 'DLqeGHPN4PE');
  assert.equal(heroKamPlaysProject.sectionId, 'hero');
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

  assert.equal(PORTFOLIO_DATA.shortFormBreakdown.highlights.length, 3);

  assert.doesNotMatch(PORTFOLIO_DATA.about.bio, /18/);
  assert.match(PORTFOLIO_DATA.about.bio, /attention to detail/);
  assert.match(PORTFOLIO_DATA.about.bioExtra, /creator's vision/);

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

test('pt-BR localization provides full Portuguese content across sections', () => {
  const pt = getPortfolioData('pt-BR');
  assert.equal(pt.locale, 'pt-BR');
  assert.equal(pt.about.heading, 'Sobre mim.');
  assert.doesNotMatch(pt.about.bio, /18/);
  assert.deepEqual(
    pt.about.meta.map((m) => ({ label: m.label, value: m.value })),
    [
      { label: 'Entrega', value: '1 a 2 dias' },
      { label: 'Pagamento', value: 'Wise' },
    ]
  );
  assert.equal(pt.contact.heading, 'Contato.');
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

test('formatBrasiliaTime formats UTC timestamp into America/Sao_Paulo 24h clock', () => {
  const sample = new Date('2026-10-23T15:05:09.000Z');
  assert.equal(formatBrasiliaTime(sample), '12:05:09');
});

test('formatCopyFeedback returns clear accessible status strings in en-US and pt-BR', () => {
  assert.equal(
    formatCopyFeedback('discord', 'frankmiind', true, 'en-US'),
    'Discord username "frankmiind" copied to clipboard!'
  );
  assert.equal(
    formatCopyFeedback('email', 'frankcontactofficial@gmail.com', false, 'en-US'),
    'Email address: frankcontactofficial@gmail.com'
  );
  assert.equal(
    formatCopyFeedback('discord', 'frankmiind', true, 'pt-BR'),
    'Usuário do Discord "frankmiind" copiado para a área de transferência!'
  );
});
