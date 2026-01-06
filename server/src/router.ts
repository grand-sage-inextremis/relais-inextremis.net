import express from 'express';
import { renderHomepage } from './controllers/renderHomepage.js';
import { renderMentionsLegales } from './controllers/renderMentionsLegales.js';



let router = express.Router();

router.get('/', renderHomepage);
router.get('/mentions-legales', renderMentionsLegales);

router.use('/assets', express.static('./public/'));



export default router;
