import { readFile } from 'fs/promises';
import type { Request, Response } from 'express';



export async function renderMentionsLegales(req: Request, res: Response)
{
	let socialMedia = JSON.parse(await readFile('./data/social-media.json', 'utf-8')) as Array<SocialMedia>;
	let mentionsLegales = JSON.parse(await readFile('./data/mentions-legales.json', 'utf-8')) as MentionsLegales;

	res.render('./index.ejs', { title: "Mentions légales", page: 'mentions-legales', socialMedia, mentionsLegales });
}
