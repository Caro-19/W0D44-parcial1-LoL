import { getDB, ObjectId } from '../config/db.js';

const COLLECTION_NAME = 'Champions';
const collection = () => getDB().collection(COLLECTION_NAME);

const toObjectId = (id) => (ObjectId.isValid(id) ? new ObjectId(id) : null);

// Trae todos los campeones, opcionalmente filtrados
export const getAllChampions = async (filter = {}) => {
  return collection().find(filter).sort({ name: 1 }).toArray();
};

// Trae los campeones de una sección puntual
export const getChampionsBySection = async (section) => {
  return collection().find({ section }).sort({ name: 1 }).toArray();
};

// Trae un campeón por su id
export const getChampionById = async (id) => {
  const _id = toObjectId(id);
  if (!_id) return null;
  return collection().findOne({ _id });
};

// Trae los campeones que pertenecen a un cliente
export const getChampionsByClient = async (clientId) => {
  const _clientId = toObjectId(clientId);
  if (!_clientId) return [];
  return collection().find({ clientId: _clientId }).sort({ name: 1 }).toArray();
};

// Cuenta el total de campeones
export const countChampions = async () => collection().countDocuments();

// Crea un campeón nuevo
export const createChampion = async (data) => {
  const doc = {
    name: data.name,
    title: data.title,
    description: data.description,
    section: data.section?.toLowerCase(),
    region: data.region,
    difficulty: data.difficulty || 'Media',
    img: data.img,
    link: data.link,
    clientId: toObjectId(data.clientId),
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const result = await collection().insertOne(doc);
  return { _id: result.insertedId, ...doc };
};

// Actualiza un campeón existente
export const updateChampion = async (id, data) => {
  const _id = toObjectId(id);
  if (!_id) return null;

  const updateDoc = { ...data, updatedAt: new Date() };
  delete updateDoc._id;

  if (updateDoc.section) updateDoc.section = updateDoc.section.toLowerCase();
  if ('clientId' in updateDoc) {
    updateDoc.clientId = updateDoc.clientId ? toObjectId(updateDoc.clientId) : null;
  }

  const result = await collection().findOneAndUpdate(
    { _id },
    { $set: updateDoc },
    { returnDocument: 'after' }
  );
  return result?.value ?? result ?? null;
};

// Elimina un campeón
export const deleteChampion = async (id) => {
  const _id = toObjectId(id);
  if (!_id) return null;
  const result = await collection().findOneAndDelete({ _id });
  return result?.value ?? result ?? null;
};
