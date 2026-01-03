import express from 'express';
import { renderHomepage } from './controllers/renderHomepage.js';



let router = express.Router();

router.get('/', renderHomepage);
router.use('/assets', express.static('./public/'));



export default router;
