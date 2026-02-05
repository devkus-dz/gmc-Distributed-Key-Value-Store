// Node.js
import { LRUCache } from './Cache.js';

export class StorageNode {
    constructor(name) {
        this.name = name;
        this.storage = new Map();
        this.cache = new LRUCache(2); // Small cache for simulation
        this.isOnline = true;
    }

    writeData(key, value) {
        this.storage.set(key, value);
        this.cache.put(key, value);
    }

    readData(key) {
        // Check cache first
        const cached = this.cache.get(key);
        if (cached) return { data: cached, source: 'CACHE' };

        // Fallback to storage
        const data = this.storage.get(key);
        if (data) {
            this.cache.put(key, data); // Update cache
            return { data, source: 'DISK' };
        }
        return null;
    }
}