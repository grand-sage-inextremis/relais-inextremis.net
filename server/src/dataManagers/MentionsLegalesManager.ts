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



export type ExtendedMentionsLegales = MentionsLegales & { hebergeur: { telWithWhitespaces: string } };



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



	async get(): Promise< ExtendedMentionsLegales | null >
	{
		try {
			let fileContent = JSON.parse(await readFile('./data/mentions-legales.json', 'utf-8'));
			let mentionsLegales = MentionsLegalesManager.convertToMentionsLegales(fileContent);

			if (!mentionsLegales)
			{
				return null;
			}

			let tel = mentionsLegales.hebergeur.tel;
			let telWithWhitespaces: string;
			let extendedHebergeur: typeof mentionsLegales.hebergeur & { telWithWhitespaces: string };
			let extendedMentionsLegales: ExtendedMentionsLegales;


			if (tel.length === 12)
			{
				telWithWhitespaces = tel[0] + tel[1] + tel[2] + ' ' + tel[3] + ' ' + tel[4] + tel[5] + ' ' + tel[6] + tel[7] + ' ' + tel[8] + tel[9] + ' ' + tel[10] + tel[11];
			}
			else {
				telWithWhitespaces = tel[0] + tel[1] + ' ' + tel[2] + tel[3] + ' ' + tel[4] + tel[5] + ' ' + tel[6] + tel[7] + ' ' + tel[8] + tel[9];
			}


			extendedHebergeur = {
				...mentionsLegales.hebergeur,
				telWithWhitespaces
			}


			extendedMentionsLegales = {
				...mentionsLegales,
				hebergeur: extendedHebergeur
			};


			return extendedMentionsLegales;
		}
		catch (error)
		{
			return null;
		}
	}
}
