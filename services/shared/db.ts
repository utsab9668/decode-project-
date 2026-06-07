import { Pool } from 'pg';
import { createClient } from 'redis';
import { MongoClient } from 'mongodb';

export const postgresPool = new Pool({
  connectionString: process.env.POSTGRES_URL || 'postgresql://postgres:password@localhost:5432/finmate',
});

export const redisClient = createClient({
  url: process.env.REDIS_URL || 'redis://localhost:6379',
});

export const mongoClient = new MongoClient(process.env.MONGODB_URI || 'mongodb://localhost:27017');

export async function connectDatabases() {
  if (!redisClient.isOpen) {
    await redisClient.connect();
  }
  await mongoClient.connect();
  await postgresPool.query('SELECT 1');
}
