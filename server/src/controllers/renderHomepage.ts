import type { Request, Response } from 'express';

import { SocialMediaManager, type SocialMedia } from '../dataManagers/SocialMediaManager.js';
import { SectionManager, type Section } from '../dataManagers/SectionManager.js';



export async function renderHomepage(req: Request, res: Response)
{
	let socialMedia = await SocialMediaManager.getAll() as Array<SocialMedia>;
	let sections = await SectionManager.getAll() as Array<Section>;

	res.render('./index.ejs', {
		title: "",
		page: 'homepage',
		socialMedia,
		sections
	});
}
