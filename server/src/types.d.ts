interface Section
{
	id: string;
	title: string;
	description: string;
	img: string;
}



interface SocialMedia
{
	id: string;
	url: string;
	logo: string;
	pseudo: string;
}



interface MentionsLegales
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



interface Contact {
	emails: {
		main: {
			address: string;
			objects: Array<{
				object: string;
				useCase: string;
			}>
		}
	}
}
