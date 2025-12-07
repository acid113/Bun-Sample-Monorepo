// TODO: Fix the redis url
import { createClient } from "redis";
import type { RedisClientType } from "redis";
// import { env } from "@repo/env";

class Cache {
  private client: RedisClientType | null = null;
  private isConnecting = false;

  /**
   * Get Redis client instance, creating connection if needed
   * Implements safe connection lifecycle - connects on first use
   */
  private async getClient(): Promise<RedisClientType> {
    if (!this.client) {
      if (this.isConnecting) {
        throw new Error("Redis connection is already being established");
      }
      this.isConnecting = true;

      this.client = createClient({
        // url: env.REDIS_URL,
        url: "redis://localhost:6379",
        socket: {
          reconnectStrategy: (retries) => {
            const delay = Math.min(retries * 50, 2000);
            return delay;
          },
        },
      });

      this.client.on("error", (err) => {
        console.error("Redis Client Error:", err);
      });

      this.client.on("connect", () => {
        this.isConnecting = false;
      });

      await this.client.connect();
    }
    return this.client;
  }

  /**
   * Get a value from Redis cache
   * @param key - Cache key
   * @returns Parsed JSON value or null if not found
   */
  async get<T>(key: string): Promise<T | null> {
    try {
      const client = await this.getClient();
      const value = await client.get(key);
      if (value === null) {
        return null;
      }
      return JSON.parse(value) as T;
    } catch (error) {
      console.error(`Cache get error for key ${key}:`, error);
      return null;
    }
  }

  /**
   * Set a value in Redis cache
   * @param key - Cache key
   * @param value - Value to cache (must be JSON-serializable)
   * @param ttl - Time to live in seconds (optional)
   */
  async set<T>(key: string, value: T, ttl?: number): Promise<void> {
    try {
      const client = await this.getClient();
      const serialized = JSON.stringify(value);
      if (ttl) {
        await client.setEx(key, ttl, serialized);
      } else {
        await client.set(key, serialized);
      }
    } catch (error) {
      console.error(`Cache set error for key ${key}:`, error);
      throw error;
    }
  }

  /**
   * Delete a key from Redis cache
   * @param key - Cache key to delete
   */
  async del(key: string): Promise<void> {
    try {
      const client = await this.getClient();
      await client.del(key);
    } catch (error) {
      console.error(`Cache del error for key ${key}:`, error);
      throw error;
    }
  }

  /**
   * Gracefully close Redis connection
   */
  async disconnect(): Promise<void> {
    if (this.client) {
      await this.client.quit();
      this.client = null;
      this.isConnecting = false;
    }
  }
}

// Export singleton instance
export const cache = new Cache();

