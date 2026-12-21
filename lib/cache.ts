type Entry = { value: string | Buffer | Record<string, string>; expiresAt?: number };

const store = new Map<string, Entry>();

function read(key: string) {
  const entry = store.get(key);
  if (entry?.expiresAt && entry.expiresAt <= Date.now()) {
    store.delete(key);
    return undefined;
  }
  return entry;
}

setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of store)
    if (entry.expiresAt && entry.expiresAt <= now) store.delete(key);
}, 60_000).unref();

export const cache = {
  async get(key: string) {
    const value = read(key)?.value;
    return typeof value === 'string' ? value : null;
  },
  async getBuffer(key: string) {
    const value = read(key)?.value;
    return Buffer.isBuffer(value) ? value : null;
  },
  async set(key: string, value: string | Buffer, mode?: 'EX', seconds?: number) {
    store.set(key, {
      value,
      expiresAt: mode === 'EX' && seconds ? Date.now() + seconds * 1000 : undefined,
    });
  },
  async hset(key: string, fields: Record<string, string>) {
    const current = read(key)?.value;
    const hash = current && typeof current === 'object' && !Buffer.isBuffer(current) ? current : {};
    store.set(key, { value: { ...hash, ...fields }, expiresAt: read(key)?.expiresAt });
  },
  async hgetall(key: string) {
    const value = read(key)?.value;
    return value && typeof value === 'object' && !Buffer.isBuffer(value) ? value : {};
  },
  async expire(key: string, seconds: number) {
    const entry = read(key);
    if (entry) entry.expiresAt = Date.now() + seconds * 1000;
  },
  async incr(key: string) {
    const entry = read(key);
    const next = (typeof entry?.value === 'string' ? parseInt(entry.value, 10) : 0) + 1;
    store.set(key, { value: String(next), expiresAt: entry?.expiresAt });
    return next;
  },
};
