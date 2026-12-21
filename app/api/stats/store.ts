import { cache } from '@/lib/cache';

const COUNT_KEY = 'rsvp_count';

export async function setCount(count: number) {
  try {
    await cache.set(COUNT_KEY, count.toString());
    console.log('Count updated in cache:', count);
  } catch (error) {
    console.error('Error setting count in cache:', error);
  }
}

export async function getCount(): Promise<number> {
  try {
    const count = await cache.get(COUNT_KEY);
    const numCount = count ? parseInt(count, 10) : 0;
    console.log('Got count from cache:', numCount);
    return numCount;
  } catch (error) {
    console.error('Error getting count from cache:', error);
    return 0;
  }
}
