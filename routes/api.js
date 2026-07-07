import { Router } from 'express';
import * as championApi from '../controllers/championApiController.js';
import * as clientApi from '../controllers/clientApiController.js';

const router = Router();

// Rutas de proyectos (campeones)
router.get('/champions', championApi.getAll);
router.get('/champions/:id', championApi.getOne);
router.post('/champions', championApi.create);
router.put('/champions/:id', championApi.update);
router.delete('/champions/:id', championApi.remove);

// Rutas de clientes
router.post('/clients', clientApi.create);
router.get('/clients', clientApi.getAll);
router.get('/clients/:id/champions', championApi.getByClient);

export default router;
