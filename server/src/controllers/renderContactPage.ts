import type { Request, Response } from 'express';

import { SocialMediaManager, type SocialMedia } from '../dataManagers/SocialMediaManager.js';
import { ContactManager, type Contact } from '../dataManagers/ContactManager.js';



export async function renderContactPage(req: Request, res: Response)
{
	let socialMedia = await SocialMediaManager.getAll() as Array<SocialMedia>;
	let contact = await ContactManager.get() as Contact;

	res.render('./index.ejs', {
		title: "Contact",
		page: 'contact',
		socialMedia,
		contact
	});
}
