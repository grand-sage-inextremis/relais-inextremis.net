import type { Request, Response } from 'express';

import { SectionManager, type Section } from '../dataManagers/SectionManager.js';



export async function renderHomepage(req: Request, res: Response)
{
	let sections = await SectionManager.getAll() as Array<Section>;

	res.render('./index.ejs', {
		title: "",
		views: ['homepage.ejs'],
		sections
	});
}
