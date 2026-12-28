export type Subdivision = {
    '3166-2 code': string;
    'Subdivision name': string;
    'Local variant': string;
    'Language code': string;
    'Romanization system': string;
    'Parent subdivision': string;
};
export type ISOData = {
    [category: string]: Subdivision[];
};
/**
 * Groups the subdivision table of an iso.org country page by category.
 */
export declare function parseSubdivisions(html: string): ISOData;
/**
 * Reads a country page of iso.org that was saved in the browser.
 */
export declare function readSubdivisionsFromFile(file: string): Promise<{
    countryCode: string;
    data: ISOData;
}>;
