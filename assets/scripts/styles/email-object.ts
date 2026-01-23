import { DynamicElement } from './DynamicElement';



const width1 = 55;



DynamicElement.create({
	parentSelector: '.email-objects',
	classNameSettings: {
		0: {
			'.email-objects': [],
			'.email-objects__content': ['info-list'],
			'.email-objects__object': ['info-list__row'],
			'.email-objects__text': ['info-list__key'],
			'.email-objects__use-case': ['info-list__value']
		},
		[width1]: {
			'.email-objects': ['email-objects--table'],
			'.email-objects__content': ['info-table'],
			'.email-objects__object': ['info-table__row'],
			'.email-objects__text': ['info-table__key'],
			'.email-objects__use-case': ['info-table__value']
		}
	},
	alwaysUpdateElements: false
});
