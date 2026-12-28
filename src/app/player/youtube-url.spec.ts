import { watchUrl, youtubeId } from './youtube-url';

describe('youtubeId', () => {
  it.each([
    'https://www.youtube.com/watch?v=aqz-KE-bpKQ&t=10',
    'https://youtu.be/aqz-KE-bpKQ?si=abc',
    'https://www.youtube.com/shorts/aqz-KE-bpKQ',
    'aqz-KE-bpKQ',
  ])('finds the id in %s', (url) => expect(youtubeId(url)).toBe('aqz-KE-bpKQ'));

  it('returns nothing when there is no film link', () => {
    expect(youtubeId('')).toBe('');
    expect(watchUrl('https://example.com')).toBe('');
  });
});
