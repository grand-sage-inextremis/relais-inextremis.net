import { readFile } from 'fs/promises';



export interface MentionsLegales
{
	hebergeur: {
		denomination: string;
		formeJuridique: string;
		adressePostale: string;
		tel: string;
		website: string;
		lienVersInfosLegales: string;
	}
}



export const MentionsLegalesManager = {

	convertToMentionsLegales(obj: any): MentionsLegales | null
	{
		if (
			   typeof obj.hebergeur === 'object'
			&& typeof obj.hebergeur.denomination === 'string'
			&& obj.hebergeur.denomination.length > 0
			&& typeof obj.hebergeur.formeJuridique === 'string'
			&& obj.hebergeur.formeJuridique.length > 0
			&& typeof obj.hebergeur.adressePostale === 'string'
			&& obj.hebergeur.adressePostale.length > 0
			&& typeof obj.hebergeur.tel === 'string'
			&& ((obj.hebergeur.tel.length === 10 && obj.hebergeur.tel[0] === '0') || (obj.hebergeur.tel.length === 12 && obj.hebergeur.tel.slice(0, 3) === '+33'))
			&& typeof obj.hebergeur.website === 'string'
			&& obj.hebergeur.website.length > 0
			&& typeof obj.hebergeur.lienVersInfosLegales === 'string'
			&& obj.hebergeur.lienVersInfosLegales.length > 0
		)
		{
			return obj as MentionsLegales;
		}

		return null;
	},



	async get(): Promise< MentionsLegales | null >
	{
		try {
			let fileContent = JSON.parse(await readFile('./data/mentions-legales.json', 'utf-8'));
			return MentionsLegalesManager.convertToMentionsLegales(fileContent);
		}
		catch (error)
		{
			return null;
		}
	}
}
