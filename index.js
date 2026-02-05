// index.js
import { DistributedSystem } from './DistributedSystem.js';

const cluster = new DistributedSystem();

// Setup Nodes
cluster.addNode("Server_Alpha");
cluster.addNode("Server_Beta");
cluster.addNode("Server_Gamma");

// Sample Data
const users = [
    { id: "user:101", data: { name: "Alice" } },
    { id: "user:102", data: { name: "Bob" } },
    { id: "user:103", data: { name: "Charlie" } },
    { id: "user:104", data: { name: "Diana" } },
    { id: "user:105", data: { name: "Eve" } },
    { id: "user:106", data: { name: "Frank" } }
];

console.log("\n--- PHASE 1: Data Distribution ---");
users.forEach(u => cluster.set(u.id, u.data));

console.log("\n--- PHASE 2: Caching Logic ---");
cluster.get("user:101"); // Read from Disk
cluster.get("user:101"); // Read from Cache

console.log("\n--- PHASE 3: Node Failure & Transparency ---");
// Force Server_Alpha offline
const alpha = cluster.nodes.get("Server_Alpha");
if (alpha) alpha.isOnline = false;

// User still gets data, unaware that Alpha is down
cluster.get("user:101");

console.log("\n--- PHASE 4: Dynamic Scaling ---");
cluster.addNode("Server_Delta");
cluster.removeNode("Server_Beta");