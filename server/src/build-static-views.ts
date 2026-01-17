import fs from 'fs';
import ejs from 'ejs';

import { ContactManager } from './dataManagers/ContactManager.js';
import { HostingProviderManager } from './dataManagers/HostingProviderManager.js';
import { SocialMediaManager } from './dataManagers/SocialMediaManager.js';



function compileEJSFile<T extends Record<string, unknown>>(filename: string, data: T)
{
	ejs.renderFile(`./views/${filename}.static.ejs`, data, function (err, HTMLResult)
	{
		if (err)
		{
			console.error(err);
			return;
		}

		fs.writeFileSync(`./views/${filename}.static.html`, HTMLResult, 'utf-8');

		console.log(`Build static view: ./views/${filename}.static.ejs => ./views/${filename}.static.html`);
	});
}



async function buildStaticViews()
{
	let contact = await ContactManager.get();
	let extendedHostingProvider = await HostingProviderManager.getExtended();
	let socialMedia = await SocialMediaManager.getAll();

	compileEJSFile('contact', { contact });
	compileEJSFile('mentions-legales', { extendedHostingProvider });
	compileEJSFile('social-media', { socialMedia });
}



buildStaticViews();



if (process.argv.includes('--watch'))
{
	fs.watch('./views/', 'utf-8', function (event, filename)
	{
		if (!filename)
		{
			console.error('NO_FILENAME');
			return;
		}

		if (filename.endsWith('.static.ejs'))
		{
			buildStaticViews();
		}
	});



	fs.watch('./data/', 'utf-8', function (event, filename)
	{
		if (!filename)
		{
			console.error('NO_FILENAME');
			return;
		}

		buildStaticViews();
	});
}
