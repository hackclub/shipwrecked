import { cache } from '@/lib/cache';

export interface RateLimitConfig {
  window: number; // Time window in seconds
  maxRequests: number; // Maximum requests allowed in the window
  keyPrefix?: string; // Optional prefix for cache keys
}

export async function checkRateLimit(
  config: RateLimitConfig,
): Promise<{ limited: boolean; remaining: number }> {
  const key = config.keyPrefix || 'rate_limit:global';
  const current = await cache.incr(key);

  if (current === 1) {
    await cache.expire(key, config.window);
  }

  const remaining = Math.max(0, config.maxRequests - current);
  return {
    limited: current > config.maxRequests,
    remaining,
  };
}

export async function withRateLimit(
  config: RateLimitConfig,
  handler: () => Promise<Response>,
): Promise<Response> {
  try {
    const { limited, remaining } = await checkRateLimit(config);

    if (limited) {
      return new Response(
        JSON.stringify({
          error: 'Too many requests',
          retryAfter: config.window,
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'Retry-After': config.window.toString(),
            'X-RateLimit-Remaining': remaining.toString(),
          },
        },
      );
    }

    return handler();
  } catch (cacheError) {
    // If the cache is unavailable, fail the request to prevent abuse
    console.error(
      'Rate limiting failed due to cache error:',
      cacheError instanceof Error ? cacheError.message : String(cacheError),
    );
    return new Response(
      JSON.stringify({
        error: 'Service temporarily unavailable',
        message: 'Please try again later',
      }),
      {
        status: 503,
        headers: {
          'Content-Type': 'application/json',
          'Retry-After': '30',
        },
      },
    );
  }
}
