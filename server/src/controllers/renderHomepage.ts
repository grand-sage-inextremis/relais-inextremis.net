import { readFile } from 'fs/promises';
import type { Request, Response } from 'express';



export async function renderHomepage(req: Request, res: Response)
{
	let socialMedia = JSON.parse(await readFile('./data/social-media.json', 'utf-8')) as Array<SocialMedia>;
	let sections = JSON.parse(await readFile('./data/sections.json', 'utf-8')) as Array<Section>;

	res.render('./index.ejs', { title: "", page: 'homepage', socialMedia, sections });
}
