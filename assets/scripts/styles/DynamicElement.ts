function rem(n : number): number
{
	return n * parseFloat(getComputedStyle(document.documentElement).fontSize);
}



type ChildElement<ChildSelector extends string> = Record<ChildSelector, Iterable<HTMLElement>>;

type ChildClassNames<ChildSelector extends string> = Record<ChildSelector, Array<string>>;


interface ClassNameSettings<ChildSelector extends string>
{
	[minWidth: number]: ChildClassNames<ChildSelector>;
}


interface DynamicElementParam<ChildSelector extends string>
{
	parentSelector: string;
	classNameSettings: ClassNameSettings<ChildSelector>;
	alwaysUpdateElements: boolean;
}


interface DynamicGridParam<ChildSelector extends string>
extends DynamicElementParam<ChildSelector>
{
	minimumColumnWidth: number;
}



export class DynamicElement<ChildSelector extends string>
{
	public static create<ChildSelector extends string>(param: DynamicElementParam<ChildSelector>): DynamicElement<ChildSelector>
	{
		let parentSelector: string;
		let classNameSettings: ClassNameSettings<ChildSelector>;
		let alwaysUpdateElements: boolean;

		let dynamicElement: DynamicElement<ChildSelector>;

		let currentSelectedWidth: number;
		let widths: Array<number>;
		let childSelectors: Array<ChildSelector>;

		let parentElements: Iterable<HTMLElement>;
		let firstParentElement: HTMLElement | null;

		let childElements: ChildElement<ChildSelector>;
		let currentClassNames: ChildClassNames<ChildSelector>;
		let allClassNames: ChildClassNames<ChildSelector>;

		
		parentSelector = param.parentSelector;
		alwaysUpdateElements = param.alwaysUpdateElements ?? true;
		classNameSettings = param.classNameSettings;


		currentSelectedWidth = 0;
		widths = Object.keys(classNameSettings).map(parseFloat).sort((a, b) => a - b);
		childSelectors = Object.keys(classNameSettings[widths[0]]) as Array<ChildSelector>

		parentElements = [];
		firstParentElement = null;

		childElements = DynamicElement.createChildObjectWithArrays(childSelectors);
		currentClassNames = DynamicElement.createChildObjectWithArrays(childSelectors);
		allClassNames = DynamicElement.createChildObjectWithArrays(childSelectors);

		for (let width of widths)
		{
			for (let childSelector of childSelectors)
			{
				allClassNames[childSelector].push(...classNameSettings[width][childSelector]);

			}
		}
		

		dynamicElement = new DynamicElement(
			parentSelector,
			parentElements,
			firstParentElement,

			childSelectors,
			childElements,
			
			classNameSettings,
			allClassNames,

			currentClassNames,
			currentSelectedWidth,

			widths
		);


		dynamicElement.updateParentElements();
		dynamicElement.updateChildElements();
		dynamicElement.updateCurrentClassNames();


		if (alwaysUpdateElements)
		{
			window.addEventListener('resize', () =>
			{
				dynamicElement.updateParentElements();
				dynamicElement.updateChildElements();
				dynamicElement.updateCurrentClassNames();
			});
		}
		else
		{
			window.addEventListener('resize', () =>
			{
				dynamicElement.updateCurrentClassNames();
			});
		}


		return dynamicElement;
	}



	public static createGrid<ChildSelector extends string>(param: DynamicGridParam<ChildSelector>): DynamicElement<ChildSelector>
	{
		let grid = DynamicElement.create(param);

		grid.updateGridColumnWidth(param.minimumColumnWidth);

		window.addEventListener('resize', () =>
		{
			grid.updateGridColumnWidth(param.minimumColumnWidth);
		});

		return grid;
	}



	public static createChildObjectWithArrays<ChildSelector extends string, T = unknown>(childSelectors: Array<ChildSelector>): Record<ChildSelector, T>
	{
		return Object.fromEntries(childSelectors.map(childSelector => [childSelector, []])) as Record<ChildSelector, T>;
	}



	constructor(
		public readonly parentSelector: string,
		public parentElements: Iterable<HTMLElement>,
		public firstParentElement: HTMLElement | null,

		public readonly childSelectors: Array<ChildSelector>,
		public childElements: ChildElement<ChildSelector>,

		public readonly classNameSettings: ClassNameSettings<ChildSelector>,
		public readonly allClassNames: ChildClassNames<ChildSelector>,

		public currentClassNames: ChildClassNames<ChildSelector>,
		public currentSelectedWidth: number,

		public readonly widths: Array<number>
	)
	{ }



	public updateParentElements(): void
	{
		this.parentElements = document.querySelectorAll(this.parentSelector);
		this.firstParentElement = document.querySelector(this.parentSelector);
	}



	public updateChildElements(): void
	{
		for (let childSelector of this.childSelectors)
		{
			this.childElements[childSelector] = document.querySelectorAll(childSelector);
		}
	}



	public updateCurrentClassNames(): void
	{
		let windowWidth: number;
		let selectedWidth: number;

		let classNamesToRemove: Array<string>;
		let classNamesToAdd: Array<string>;


		if (!this.firstParentElement)
		{
			return;
		}


		windowWidth = parseFloat(getComputedStyle(this.firstParentElement).width);
		selectedWidth = this.currentSelectedWidth;


		for (let width of this.widths)
		{
			if (windowWidth < rem(width))
			{
				break;
			}
			
			selectedWidth = width;
		}


		this.currentSelectedWidth = selectedWidth;


		for (let childSelector of this.childSelectors)
		{
			classNamesToAdd = this.classNameSettings[selectedWidth][childSelector];
			classNamesToRemove = this.allClassNames[childSelector].filter(className => !classNamesToAdd.includes(className));


			for (let childElements of this.childElements[childSelector])
			{
				childElements.classList.add(...classNamesToAdd);
				childElements.classList.remove(...classNamesToRemove);
			}
		}
	}



	public updateGridColumnWidth(minimumColumnWidth: number): void
	{
		let width: number;


		if (this.currentSelectedWidth === 0)
		{
			width = minimumColumnWidth;
		}
		else {
			width = this.currentSelectedWidth;
		}

		
		for(let parentElement of this.parentElements)
		{
			parentElement.style.gridTemplateColumns = `repeat(auto-fit, minmax(${width}rem, 1fr))`;
		}
	}
}
