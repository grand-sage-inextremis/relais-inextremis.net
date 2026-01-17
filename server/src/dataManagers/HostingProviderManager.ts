import { readFile } from 'fs/promises';



export interface HostingProvider
{
	name: string;
	legalStatus: string;
	address: string;
	tel: string;
	website: string;
	linkToAllLegalInformations: string;
}



export type ExtendedHostingProvider = HostingProvider & { tel_withoutWhitespaces: string };



export const HostingProviderManager = {

	convertToHostingProvider(obj: any): HostingProvider | null
	{
		if (
			   typeof obj.name === 'string'
			&& obj.name.length > 0
			&& typeof obj.legalStatus === 'string'
			&& obj.legalStatus.length > 0
			&& typeof obj.address === 'string'
			&& obj.address.length > 0
			&& typeof obj.tel === 'string'
			&& obj.tel.length > 0
			&& typeof obj.website === 'string'
			&& obj.website.length > 0
			&& typeof obj.linkToAllLegalInformations === 'string'
			&& obj.linkToAllLegalInformations.length > 0
		)
		{
			return obj as HostingProvider;
		}

		return null;
	},



	async get(): Promise< HostingProvider | null >
	{
		try {
			let fileContent = JSON.parse(await readFile('./data/hosting-provider.json', 'utf-8'));
			return HostingProviderManager.convertToHostingProvider(fileContent);
		}
		catch (error)
		{
			return null;
		}
	},



	async getExtended(): Promise< ExtendedHostingProvider | null >
	{
		let hostingProvider = await HostingProviderManager.get();


		if (!hostingProvider)
		{
			return null;
		}


		return {
			...hostingProvider,
			tel_withoutWhitespaces: hostingProvider.tel.replaceAll(' ', '')
		};
	}
}
