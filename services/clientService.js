import { getDB, ObjectId } from '../config/db.js';

const COLLECTION_NAME = 'Clients';
const collection = () => getDB().collection(COLLECTION_NAME);

const toObjectId = (id) => (ObjectId.isValid(id) ? new ObjectId(id) : null);

// Trae todos los clientes
export const getAllClients = async () => {
  return collection().find({}).sort({ nombre: 1 }).toArray();
};

// Crea un cliente nuevo
export const createClient = async (data) => {
  const doc = {
    nombre: data.nombre,
    foto: data.foto,
    descripcion: data.descripcion,
    createdAt: new Date(),
  };
  const result = await collection().insertOne(doc);
  return { _id: result.insertedId, ...doc };
};
