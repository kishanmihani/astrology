import { MongoClient } from "mongodb";

const globalForMongo = globalThis;

function getMongoUri() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is not configured.");
  }
  return uri;
}

export function getMongoDbName() {
  return process.env.MONGODB_DB || "astrology";
}

export async function getMongoClient() {
  const uri = getMongoUri();

  if (!globalForMongo._mongoClientPromise) {
    const client = new MongoClient(uri);
    globalForMongo._mongoClientPromise = client.connect().catch((error) => {
      globalForMongo._mongoClientPromise = undefined;
      throw error;
    });
  }

  return globalForMongo._mongoClientPromise;
}

export async function getDatabase() {
  const client = await getMongoClient();
  return client.db(getMongoDbName());
}
