import { Router } from 'express';
import * as pageController from '../controllers/pageController.js';

const router = Router();

router.get('/', pageController.renderHome);
router.get('/section/:section', pageController.renderSection);
router.get('/champion/:id', pageController.renderChampionDetail);

export default router;
