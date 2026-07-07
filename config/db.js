import { MongoClient, ObjectId } from 'mongodb';

const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri);

let db = null;

// Conecta a MongoDB una sola vez y reutiliza la conexión
export const connectDB = async () => {
  if (db) return db;
  try {
    await client.connect();
    db = client.db();
    console.log(`✅ MongoDB conectado -> base de datos: ${db.databaseName}`);
    return db;
  } catch (error) {
    console.error(`❌ Error conectando a MongoDB: ${error.message}`);
    process.exit(1);
  }
};

// Devuelve la conexión ya establecida
export const getDB = () => {
  if (!db) {
    throw new Error('La base de datos no está conectada. Llamá a connectDB() primero.');
  }
  return db;
};

export { ObjectId };
