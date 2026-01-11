import { readFile } from 'fs/promises';



export interface Section
{
	id: string;
	title: string;
	description: string;
	img: string;
}



export const SectionManager = {
	
	convertToSection(obj: any): Section | null
	{
		if (
			   typeof obj.id === 'string'
			&& typeof obj.title === 'string'
			&& typeof obj.description === 'string'
			&& typeof obj.img === 'string'
			&& obj.id.length > 0
			&& obj.title.length > 0
			&& obj.description.length > 0
			&& obj.img.length > 0
		)
		{
			return obj as Section;
		}

		return null;
	},



	convertToSocialMediaArray(obj: any): Array<Section> | null
	{
		if (!Array.isArray(obj))
			return null;

		obj = obj.map(SectionManager.convertToSection)
				 .filter(item => item !== null);

		if (obj.length === 0)
			return null;

		return obj as Array<Section>;
	},



	async getAll(): Promise< Array<Section> | null >
	{
		try {
			let fileContent = JSON.parse(await readFile('./data/sections.json', 'utf-8'));
			return SectionManager.convertToSocialMediaArray(fileContent);
		}
		catch (error)
		{
			return null;
		}
	}
}
