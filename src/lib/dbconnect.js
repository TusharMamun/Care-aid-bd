const uri = process.env.MONGODB_URI;
const dbName = process.env.DBNAME;

// Validate environment variables
if (!uri) {
  throw new Error('MONGODB_URI environment variable is not defined');
}
if (!dbName) {
  throw new Error('DBNAME environment variable is not defined');
}

export const collections = {
  SERVICE: "services"
};

const { MongoClient, ServerApiVersion } = require('mongodb');

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

// Optional: Test the connection
export const connectToDatabase = async () => {
  try {
    await client.connect();
    await client.db(dbName).command({ ping: 1 });
    console.log("Successfully connected to MongoDB!");
  } catch (error) {
    console.error("Failed to connect to MongoDB:", error);
    throw error;
  }
};

export const dbconnect = (cname) => {
  return client.db(dbName).collection(cname);
};