// Cache.js
export class LRUCache {
    constructor(capacity = 3) {
        this.capacity = capacity;
        this.cache = new Map();
    }

    get(key) {
        if (!this.cache.has(key)) return null;
        const val = this.cache.get(key);
        this.cache.delete(key);
        this.cache.set(key, val); // Refresh position
        return val;
    }

    put(key, value) {
        if (this.cache.has(key)) this.cache.delete(key);
        if (this.cache.size >= this.capacity) {
            // Map keys() returns an iterator in insertion order
            const oldestKey = this.cache.keys().next().value;
            this.cache.delete(oldestKey);
        }
        this.cache.set(key, value);
    }
}