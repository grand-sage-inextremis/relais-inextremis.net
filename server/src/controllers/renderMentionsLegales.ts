import type { Request, Response } from 'express';



export async function renderMentionsLegales(req: Request, res: Response)
{
	res.render('./index.ejs', {
		title: "Mentions légales",
		views: ['mentions-legales.static.html']
	});
}
