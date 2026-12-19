import { expect, it } from 'vitest';
import { getImageUrl } from './cron.service.js';

it('finds the image wherever the feed puts it', () => {
  const html = '<p><img alt="x" src="https://a.de/html.jpg" /></p>';

  expect(
    getImageUrl({ enclosure: { url: 'https://a.de/enc.jpg' }, content: html }),
  ).toBe('https://a.de/enc.jpg');
  expect(
    getImageUrl({ mediaContent: { $: { url: 'https://a.de/media.jpg' } } }),
  ).toBe('https://a.de/media.jpg');
  expect(getImageUrl({ 'content:encoded': html })).toBe(
    'https://a.de/html.jpg',
  );
  expect(getImageUrl({ content: html })).toBe('https://a.de/html.jpg');
  expect(getImageUrl({ content: 'no image' })).toBeUndefined();
});
