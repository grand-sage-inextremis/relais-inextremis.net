import express from 'express';
import { renderHomepage } from './controllers/renderHomepage.js';
import { renderContactPage, renderMentionsLegalesPage } from './controllers/staticPagesControllers.js';



let router = express.Router();

router.get('/', renderHomepage);
router.get('/mentions-legales', renderMentionsLegalesPage);
router.get('/contact', renderContactPage);

router.use('/assets', express.static('./public/'));



export default router;
