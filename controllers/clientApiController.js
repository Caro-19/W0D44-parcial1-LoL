import * as clientService from '../services/clientService.js';

// Trae todos los clientes
export const getAll = async (req, res) => {
  try {
    const clients = await clientService.getAllClients();
    res.json({ ok: true, total: clients.length, data: clients });
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  }
};

// Crea un cliente nuevo
export const create = async (req, res) => {
  try {
    const { nombre, foto, descripcion } = req.body;

    if (!nombre || !foto || !descripcion) {
      return res.status(400).json({
        ok: false,
        error: 'Faltan campos obligatorios: nombre, foto, descripcion',
      });
    }

    const client = await clientService.createClient({ nombre, foto, descripcion });
    res.status(201).json({ ok: true, data: client });
  } catch (error) {
    res.status(400).json({ ok: false, error: error.message });
  }
};
