import { createDefaultSettings } from './operations';
import type { FilterSettings, CssFilter } from './operations';

const storageKey = 'pixel-lab-settings';

export function loadSettings(): FilterSettings {
    const defaults = createDefaultSettings();

    try {
        const json = localStorage.getItem(storageKey);
        if (json === null) return defaults;

        const saved: unknown = JSON.parse(json);
        if (typeof saved !== 'object' || saved === null) return defaults;

        const values = saved as Record<string, unknown>;
        for (const id of Object.keys(defaults) as CssFilter[]) {
            const value = values[id];
            if (typeof value === 'number' && Number.isFinite(value)) {
                defaults[id]
            }
        }
    } catch (error) {
        console.warn('Kunne ikke lese filterinnstillinger', error);
    }

    return defaults;
}

export function saveSettings(settings: FilterSettings): void {
    try {
        localStorage.setItem(storageKey, JSON.stringify(settings));
    } catch (error) {
        console.warn('Kunne ikke lagre filterinnstillinger', error);
    }
}