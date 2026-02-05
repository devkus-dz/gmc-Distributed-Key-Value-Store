// DistributedSystem.js
import { StorageNode } from './StorageNode.js';

export class DistributedSystem {
    constructor() {
        this.nodes = new Map();
        this.ring = [];
    }

    // Basic hash function
    _hash(key) {
        let hash = 0;
        for (let i = 0; i < key.length; i++) {
            hash = (hash << 5) - hash + key.charCodeAt(i);
            hash |= 0;
        }
        return Math.abs(hash);
    }

    addNode(nodeName) {
        const node = new StorageNode(nodeName);
        this.nodes.set(nodeName, node);
        this.ring.push({ hash: this._hash(nodeName), nodeName });
        this.ring.sort((a, b) => a.hash - b.hash);
        console.log(`[System] Node ${nodeName} joined.`);
    }

    removeNode(nodeName) {
        this.ring = this.ring.filter(n => n.nodeName !== nodeName);
        this.nodes.delete(nodeName);
        console.log(`[System] Node ${nodeName} removed.`);
    }

    _getTargetNode(key) {
        const hash = this._hash(key);
        let target = this.ring.find(n => n.hash >= hash) || this.ring[0];

        const node = this.nodes.get(target.nodeName);

        // Fault Tolerance: Check if node is online
        if (!node.isOnline) {
            console.warn(`[Failover] ${node.name} offline. Redirecting...`);
            return this._getBackupNode(target.nodeName);
        }
        return node;
    }

    _getBackupNode(failedNodeName) {
        const index = this.ring.findIndex(n => n.nodeName === failedNodeName);
        const nextIndex = (index + 1) % this.ring.length;
        return this.nodes.get(this.ring[nextIndex].nodeName);
    }

    // Public API (Transparency)
    set(key, value) {
        const node = this._getTargetNode(key);
        node.writeData(key, value);
        console.log(`[Write] "${key}" -> ${node.name}`);
    }

    get(key) {
        const node = this._getTargetNode(key);
        const result = node.readData(key);

        if (result) {
            console.log(`[Read] "${key}" from ${node.name} (${result.source})`);
            return result.data;
        }
        return "404 Not Found";
    }
}