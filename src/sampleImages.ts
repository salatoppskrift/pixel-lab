import landscape from '../testbilde.svg?url';
import stillLife from './assets/still-life.svg?url';
import diagram from './assets/diagram.svg';

export type SampleImage = {
    name: string;
    filename: string;
    url: string;
};

export const sampleImages: SampleImage[] = [
    { name: 'Landskap', filename: 'landskap.svg', url: landscape },
    { name: 'Lys og farger', filename: 'lys-og-farger.svg', url: stillLife },
    { name: 'Fagdiagram', filename: 'fagdiagram.svg', url: diagram },
];