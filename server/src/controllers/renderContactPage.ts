import { readFile } from 'fs/promises';
import type { Request, Response } from 'express';



export async function renderContactPage(req: Request, res: Response)
{
	let socialMedia = JSON.parse(await readFile('./data/social-media.json', 'utf-8')) as Array<SocialMedia>;
	let contact = JSON.parse(await readFile('./data/contact.json', 'utf-8')) as Contact;

	res.render('./index.ejs', { title: "Contact", page: 'contact', socialMedia, contact });
}
