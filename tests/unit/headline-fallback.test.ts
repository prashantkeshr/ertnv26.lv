import { describe, expect, it } from 'vitest';
import { matchSnapshot } from '@/features/news/matchSnapshot';
import type { NewsItem } from '@/types/schemas';

const item = (headline: string, summary = '', publishedOn = '2026-12-01'): NewsItem => ({
  id: 'aaaaaaaaaaaa', headline, summary, publisherName: 'WTO', sourceId: 'wto-news', publishedOn, url: 'https://example.org/a', categories: ['policy' as NewsItem['categories'][number]],
});

describe('headline fallback from the stored snapshot', () => {
  const items = [item('Coffee exports rise', '', '2026-11-01'), item('Port update', 'Congestion hits coffee shipments', '2026-12-02'), item('Steel tariffs')];
  it('matches every word in headline or summary, newest first', () => {
    expect(matchSnapshot(items, 'Coffee').map((i) => i.headline)).toEqual(['Port update', 'Coffee exports rise']);
    expect(matchSnapshot(items, 'coffee congestion').map((i) => i.headline)).toEqual(['Port update']);
  });
  it('returns nothing for an empty query or no match', () => {
    expect(matchSnapshot(items, '  ')).toEqual([]);
    expect(matchSnapshot(items, 'bananas')).toEqual([]);
  });
});
