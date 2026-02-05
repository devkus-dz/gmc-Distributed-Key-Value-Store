# Distributed Key-Value Storage System

A robust simulation of a distributed key-value store built with **ES6 JavaScript**. This project demonstrates core distributed system principles, including **Consistent Hashing**, **LRU Caching**, **Fault Tolerance**, and **Location Transparency**.

---

## 🚀 Overview

This system simulates a cluster of storage nodes that dynamically handle data distribution. Unlike traditional hashing ($key \pmod N$), this implementation uses a **Hash Ring** to ensure minimal data movement during scaling and high availability during node failures.



---

## 🛠️ Key Features

### 1. Consistent Hashing (Scalability)
The system maps both nodes and keys onto a logical circle (the Ring). 
* **Dynamic Scaling:** When a node joins or leaves, only a small fraction of keys are re-mapped.
* **Balanced Distribution:** Keys are assigned to the first node encountered clockwise on the ring.

### 2. LRU Caching Layer (Performance)
Each node is equipped with a **Least Recently Used (LRU)** cache.
* **Efficiency:** Frequently accessed data (like `user:101`) is served instantly from memory.
* **Eviction Policy:** When the cache reaches capacity, the oldest accessed items are removed to make room for new data.



### 3. Fault Tolerance (Availability)
The system is designed to handle "Independent Failures." 
* If a targeted node goes offline, the **Transparency Layer** automatically reroutes the request to the next available node in the ring.
* This ensures the system remains operational even if specific hardware components fail.

### 4. Location Transparency
The user interacts with a single API (`get` and `set`). The complexity of hashing, node selection, and failover is entirely hidden from the end-user.

---

## 📂 Project Structure

The codebase is modularized to follow modern software engineering best practices:

* **`Cache.js`**: Pure logic for the LRU eviction policy.
* **`StorageNode.js`**: Represents the physical server, managing its own disk storage and local cache.
* **`DistributedSystem.js`**: The coordinator/middleware that manages the Hash Ring and node health.
* **`index.js`**: The simulation script that executes data entry, cache testing, and failure scenarios.
* **`package.json`**: Configures the environment for ES6 Modules.

---

## 🚦 Getting Started

### Prerequisites
* [Node.js](https://nodejs.org/) (Version 14 or higher recommended)

### Installation
1. Clone the repository.
2. Ensure you have the `package.json` file with `"type": "module"` in the root directory.

### Running the Simulation
Execute the project using the following command:
```bash
npm start
```
## 📊 Simulation Results
When you run the script, the system will demonstrate:

- 1. Data Distribution: Assigning Alice, Bob, and others to different nodes based on their hashes.

- 2. Cache Hits: Retrieving data from the cache on the second request.

- 3. Failover Logic: Automatically redirecting a request when a primary node is forced offline.

- 4. Scaling: Adding new nodes to the ring dynamically.