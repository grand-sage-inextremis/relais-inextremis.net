import { readFile } from 'fs/promises';



interface EmailObject
{
	object: string;
	useCase: string;
}



export interface Contact
{
	emails: {
		main: {
			address: string;
			objects: Array<EmailObject>
		}
	}
}



export const ContactManager = {

	convertToEmailObject(obj: any): EmailObject | null
	{
		if (
			   typeof obj.object === 'string'
			&& typeof obj.useCase === 'string'
			&& obj.object.length > 0
			&& obj.useCase.length > 0
		)
		{
			return obj as EmailObject;
		}

		return null;
	},



	convertToEmailObjectArray(obj: any): Array<EmailObject> | null
	{
		if (!Array.isArray(obj))
			return null;

		obj = obj.map(ContactManager.convertToEmailObject)
				 .filter(item => item !== null);

		if (obj.length === 0)
			return null;

		return obj as Array<EmailObject>;
	},



	convertToContact(obj: any): Contact | null
	{
		if (
			   typeof obj.emails !== 'object'
			|| typeof obj.emails.main !== 'object'
			|| typeof obj.emails.main.address !== 'string'
			|| obj.emails.main.address.length === 0
			|| typeof obj.emails.main.objects !== 'object'
		)
		{
			return null;
		}


		let objects = ContactManager.convertToEmailObjectArray(obj.emails.main.objects);

		if (objects === null)
			return null;
		
		
		let obj2 = {...obj};

		obj2.emails.main.objects = objects;

		return obj2 as Contact;
	},



	async get(): Promise< Contact | null >
	{
		try {
			let fileContent = JSON.parse(await readFile('./data/contact.json', 'utf-8'));
			return ContactManager.convertToContact(fileContent);
		}
		catch (error)
		{
			return null;
		}
	}
}
