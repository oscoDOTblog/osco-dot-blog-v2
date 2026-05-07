import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || 'Osco';

let cached = global._mongoDanceNotes;

if (!cached) {
  cached = global._mongoDanceNotes = { client: null, db: null, promise: null };
}

export async function getMongoDb() {
  if (!uri) {
    throw new Error('Missing MONGODB_URI environment variable.');
  }

  if (cached.db) {
    return cached.db;
  }

  if (!cached.promise) {
    const client = new MongoClient(uri);
    cached.promise = client.connect().then((connectedClient) => {
      cached.client = connectedClient;
      cached.db = connectedClient.db(dbName);
      return cached.db;
    });
  }

  return cached.promise;
}
