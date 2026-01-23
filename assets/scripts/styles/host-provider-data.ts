import { DynamicElement } from './DynamicElement';



const width1 = 40;



DynamicElement.create({
	parentSelector: '.host-provider-data',
	classNameSettings: {
		0: {
			'.host-provider-data': [],
			'.host-provider-data__list': ['info-list'],
			'.host-provider-data__row': ['info-list__row'],
			'.host-provider-data__key': ['info-list__key'],
			'.host-provider-data__value': ['info-list__value']
		},
		[width1]: {
			'.host-provider-data': ['host-provider-data--table'],
			'.host-provider-data__list': ['info-table'],
			'.host-provider-data__row': ['info-table__row'],
			'.host-provider-data__key': ['info-table__key'],
			'.host-provider-data__value': ['info-table__value']
		}
	},
	alwaysUpdateElements: false
});
