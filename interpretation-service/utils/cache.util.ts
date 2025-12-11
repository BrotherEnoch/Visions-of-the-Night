// interpretation-service/utils/cache.util.ts
const cache = new Map<string, { data: any; ttl: number }>();

export const Cache = {
  set: (key: string, data: any, ttlMs = 3600000) => {
    cache.set(key, { data, ttl: Date.now() + ttlMs });
  },
  get: (key: string) => {
    const item = cache.get(key);
    if (item && item.ttl > Date.now()) return item.data;
    cache.delete(key);
    return null;
  },
};