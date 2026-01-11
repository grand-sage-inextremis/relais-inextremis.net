import { readFile } from 'fs/promises';



export interface SocialMedia
{
	id: string;
	url: string;
	logo: string;
	pseudo: string;
}



export const SocialMediaManager = {
	
	convertToSocialMedia(obj: any): SocialMedia | null
	{
		if (
			   typeof obj.id === 'string'
			&& typeof obj.url === 'string'
			&& typeof obj.logo === 'string'
			&& typeof obj.pseudo === 'string'
			&& obj.id.length > 0
			&& obj.url.length > 0
			&& obj.logo.length > 0
			&& obj.pseudo.length > 0
		)
		{
			return obj as SocialMedia;
		}

		return null;
	},



	convertToSocialMediaArray(obj: any): Array<SocialMedia> | null
	{
		if (!Array.isArray(obj))
			return null;

		obj = obj.map(SocialMediaManager.convertToSocialMedia)
				 .filter(item => item !== null);

		if (obj.length === 0)
			return null;

		return obj as Array<SocialMedia>;
	},



	async getAll(): Promise< Array<SocialMedia> | null >
	{
		try {
			let fileContent = JSON.parse(await readFile('./data/social-media.json', 'utf-8'));
			return SocialMediaManager.convertToSocialMediaArray(fileContent);
		}
		catch (error)
		{
			return null;
		}
	}
}
