import type { Request, Response } from 'express';

import { SocialMediaManager, type SocialMedia } from '../dataManagers/SocialMediaManager.js';
import { MentionsLegalesManager, type MentionsLegales } from '../dataManagers/MentionsLegalesManager.js';



export async function renderMentionsLegales(req: Request, res: Response)
{
	let socialMedia = await SocialMediaManager.getAll() as Array<SocialMedia>;
	let mentionsLegales = await MentionsLegalesManager.get() as MentionsLegales;


	let tel = mentionsLegales.hebergeur.tel;
	let telWithWhitespaces: string;
	let hebergeurForRendering: typeof mentionsLegales.hebergeur & { telWithWhitespaces: string };
	let mentionsLegalesForRendering: typeof mentionsLegales & { hebergeur: { telWithWhitespaces: string } };


	if (tel.length === 12)
	{
		telWithWhitespaces = tel[0] + tel[1] + tel[2] + ' ' + tel[3] + ' ' + tel[4] + tel[5] + ' ' + tel[6] + tel[7] + ' ' + tel[8] + tel[9] + ' ' + tel[10] + tel[11];
	}
	else {
		telWithWhitespaces = tel[0] + tel[1] + ' ' + tel[2] + tel[3] + ' ' + tel[4] + tel[5] + ' ' + tel[6] + tel[7] + ' ' + tel[8] + tel[9];
	}


	hebergeurForRendering = {
		...mentionsLegales.hebergeur,
		telWithWhitespaces
	}


	mentionsLegalesForRendering = {
		...mentionsLegales,
		hebergeur: hebergeurForRendering
	};


	res.render('./index.ejs', {
		title: "Mentions légales",
		page: 'mentions-legales',
		socialMedia,
		mentionsLegales: mentionsLegalesForRendering
	});
}
