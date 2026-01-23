window.addEventListener('resize', function (event)
{
	let elementsToHidden = document.querySelectorAll('.hidden');
	let elementsToDisplay = document.querySelectorAll('.not-hidden');

	for (let element of elementsToHidden)
	{
		element.setAttribute('hidden', 'true')
	}

	for (let element of elementsToDisplay)
	{
		element.setAttribute('hidden', 'false')
	}
});
