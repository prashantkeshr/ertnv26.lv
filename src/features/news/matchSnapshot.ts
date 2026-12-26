/** Stored official headlines that contain every search word; used when the live news service fails. */
import type { NewsItem } from '@/types/schemas';

export function matchSnapshot(items: NewsItem[], query: string, limit = 5): NewsItem[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  return items
    .filter((i) => {
      const text = `${i.headline} ${i.summary}`.toLowerCase();
      return words.every((w) => text.includes(w));
    })
    .sort((a, b) => b.publishedOn.localeCompare(a.publishedOn))
    .slice(0, limit);
}
