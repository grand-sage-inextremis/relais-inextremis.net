import express from 'express';
import { renderHomepage } from './controllers/renderHomepage.js';
import { renderMentionsLegales } from './controllers/renderMentionsLegales.js';
import { renderContactPage } from './controllers/renderContactPage.js';



let router = express.Router();

router.get('/', renderHomepage);
router.get('/mentions-legales', renderMentionsLegales);
router.get('/contact', renderContactPage);

router.use('/assets', express.static('./public/'));



export default router;
