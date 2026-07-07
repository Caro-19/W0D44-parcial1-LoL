import * as championService from '../services/championService.js';

// Trae todos los proyectos, con filtro opcional por sección, dificultad o región
export const getAll = async (req, res) => {
  try {
    const { section, difficulty, region } = req.query;
    const filter = {};
    if (section) filter.section = section.toLowerCase();
    if (difficulty) filter.difficulty = difficulty;
    if (region) filter.region = new RegExp(region, 'i');

    const champions = await championService.getAllChampions(filter);
    res.json({ ok: true, total: champions.length, data: champions });
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  }
};

// Trae un proyecto puntual por id
export const getOne = async (req, res) => {
  try {
    const champion = await championService.getChampionById(req.params.id);
    if (!champion) {
      return res.status(404).json({ ok: false, error: 'Campeón no encontrado' });
    }
    res.json({ ok: true, data: champion });
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  }
};

// Trae los proyectos de un cliente en particular
export const getByClient = async (req, res) => {
  try {
    const champions = await championService.getChampionsByClient(req.params.clientId);
    res.json({ ok: true, total: champions.length, data: champions });
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  }
};

// Crea un proyecto nuevo, para un cliente en particular
export const create = async (req, res) => {
  try {
    const { name, title, description, section, region, difficulty, img, link, clientId } = req.body;

    if (!name || !title || !description || !section || !region || !img || !link || !clientId) {
      return res.status(400).json({
        ok: false,
        error: 'Faltan campos obligatorios: name, title, description, section, region, img, link, clientId',
      });
    }

    const champion = await championService.createChampion({
      name, title, description, section, region, difficulty, img, link, clientId,
    });
    res.status(201).json({ ok: true, data: champion });
  } catch (error) {
    res.status(400).json({ ok: false, error: error.message });
  }
};

// Modifica un proyecto existente
export const update = async (req, res) => {
  try {
    const allowedFields = ['name', 'title', 'description', 'section', 'region', 'difficulty', 'img', 'link', 'clientId'];
    const data = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) data[field] = req.body[field];
    }

    const updated = await championService.updateChampion(req.params.id, data);
    if (!updated) {
      return res.status(404).json({ ok: false, error: 'Campeón no encontrado' });
    }
    res.json({ ok: true, data: updated });
  } catch (error) {
    res.status(400).json({ ok: false, error: error.message });
  }
};

// Elimina un proyecto
export const remove = async (req, res) => {
  try {
    const deleted = await championService.deleteChampion(req.params.id);
    if (!deleted) {
      return res.status(404).json({ ok: false, error: 'Campeón no encontrado' });
    }
    res.json({ ok: true, message: `Campeón "${deleted.name}" eliminado correctamente` });
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  }
};
