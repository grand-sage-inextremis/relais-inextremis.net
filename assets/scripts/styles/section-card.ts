import { DynamicElement } from './DynamicElement';



const minimumColumnWidth = 15;
const width1 = 35;



DynamicElement.createGrid({
	parentSelector: '.section-card-grid',
	minimumColumnWidth,
	classNameSettings: {
		0: {
			'.section-card-grid': ['section-card-grid--header'],
			'.section-card': [],
			'.section-card__icon': ['hidden'],
			'.section-card__text': [],
			'.section-card__title': ['frame__header', 'frame__header--icon'],
			'.section-card__description': ['frame__content']
		},
		[width1]: {
			'.section-card-grid': ['section-card-grid--left-img'],
			'.section-card': ['frame--left-img'],
			'.section-card__icon': ['not-hidden', 'frame__img', 'frame__img--icon'],
			'.section-card__text': ['frame__content'],
			'.section-card__title': ['title'],
			'.section-card__description': ['text']
		}
	},
	alwaysUpdateElements: false
});
