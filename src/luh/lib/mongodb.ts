import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/luhstyle";
const options = {};

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

if (!process.env.MONGODB_URI) {
  // For development only: create a singleton client
  if (!global._mongoClientPromise) {
    global._mongoClientPromise = MongoClient.connect(uri, options).then(
      (client) => {
        return client;
      },
    );
  }
  clientPromise = global._mongoClientPromise;
} else {
  clientPromise = MongoClient.connect(uri, options);
}

export default clientPromise;
