/*
 * Copyright 2026, jayree
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
import fs from 'fs-extra';
import { tabletojson } from 'tabletojson';

export type Subdivision = {
  '3166-2 code': string;
  'Subdivision name': string;
  'Local variant': string;
  'Language code': string;
  'Romanization system': string;
  'Parent subdivision': string;
};

export type ISOData = { [category: string]: Subdivision[] };

/**
 * Groups the subdivision table of an iso.org country page by category.
 */
export function parseSubdivisions(html: string): ISOData {
  const tables = tabletojson.convert(html) as Array<Array<Subdivision & { 'Subdivision category': string }>>;
  const table = tables.find((rows) => rows[0] && '3166-2 code' in rows[0]) ?? [];
  const data: ISOData = {};
  for (const { 'Subdivision category': category, ...subdivision } of table) {
    data[category] ??= [];
    data[category].push(subdivision);
  }
  return data;
}

/**
 * Reads a country page of iso.org that was saved in the browser.
 */
export async function readSubdivisionsFromFile(file: string): Promise<{ countryCode: string; data: ISOData }> {
  const data = parseSubdivisions(await fs.readFile(file, 'utf8'));
  const countryCode = /^([A-Z]{2})-/.exec(Object.values(data)[0]?.[0]['3166-2 code'] ?? '')?.[1];
  if (!countryCode) {
    throw new Error(
      `No subdivisions found in ${file}. Open the country on https://www.iso.org/obp/ui/ and save it in Chrome or Firefox as "Webpage, Complete". Safari only saves the page without its data.`,
    );
  }
  return { countryCode, data };
}
