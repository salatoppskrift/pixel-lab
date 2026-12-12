export type CssFilter = "none" | "blur" | "brightness" | "contrast" | "drop-shadow" | "grayscale" | "hue-rotate" | "invert" | "opacity" | "saturate" | "sepia" | "url";

export type FilterOperation = {
    id: CssFilter,
    label: string,
    filter: CssFilter,
    unit: '%' | "deg" | "px",
    defaultValue: number
} & ( | { 
        control: 'toggle' 
    } | {
        control: 'range',
        min: number,
        max: number,
        step: number
    }
);

export type FilterSettings = Record<CssFilter, number>;

export function createDefaultSettings(): FilterSettings {
    return Object.fromEntries(operations.map(operation => [operation.id as String, operation.defaultValue]));
}

type CssFilterString = Record<CssFilter, string>;
// type cssFilters extends Record<CssFilter, '%' | 'deg' | 'px' | string> = {
//     url: "url"
// }

export function createFilterString(settings: FilterSettings): string {
    return operations
        .filter(operation => settings[operation.id] !== operation.defaultValue)
        .map(operation => `${operation.filter}(${settings[operation.id]}${operation.unit})`)
        .join(' ') || 'none';
}

export const operations: FilterOperation[] = [
    {
        id: 'grayscale',
        label: 'Gråtoner',
        filter: 'grayscale',
        unit: '%',
        control: 'toggle',
        defaultValue: 0
    },
    { 
        id: 'invert',
        label: 'Inverter',
        filter: 'invert',
        unit: '%',
        control: 'toggle',
        defaultValue: 0
    },
    { 
        id: 'sepia',
        label: 'Sepia',
        filter: 'sepia',
        unit: '%',
        control: 'toggle',
        defaultValue: 0
    },
    {
        id: 'brightness',
        label: 'Lysstyrke',
        filter: 'brightness',
        unit: '%',
        control: 'range',
        defaultValue: 100,
        min: 0,
        max: 200,
        step: 1 
    },
    {
        id: 'contrast',
        label: 'Kontrast',
        filter: 'contrast',
        unit: '%',
        control: 'range',
        defaultValue: 100,
        min: 0,
        max: 200,
        step: 1
    }
];