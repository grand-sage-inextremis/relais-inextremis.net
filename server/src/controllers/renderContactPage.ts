import type { Request, Response } from 'express';



export async function renderContactPage(req: Request, res: Response)
{
	res.render('./index.ejs', {
		title: "Contact",
		views: ['contact.static.html']
	});
}
