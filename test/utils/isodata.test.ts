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
import { describe, it } from 'mocha';
import { expect } from 'chai';
import { parseSubdivisions, readSubdivisionsFromFile } from '../../src/utils/isodata.js';

const fixture = 'test/fixtures/iso-lu.html';

describe('isodata', () => {
  it('reads the country and its subdivisions from a saved page', async () => {
    const { countryCode, data } = await readSubdivisionsFromFile(fixture);
    expect(countryCode).to.equal('LU');
    expect(Object.keys(data)).to.deep.equal(['canton', 'district']);
    expect(data.canton).to.have.length(3);
    expect(data.district[0]).to.include({
      '3166-2 code': 'LU-D',
      'Subdivision name': 'Diekirch',
      'Local variant': 'Dikrech',
      'Language code': 'lb',
    });
    expect(data.district[0]).to.not.have.property('Subdivision category');
  });

  it('returns no data for a page without subdivisions', () => {
    expect(parseSubdivisions('<table><tr><th>a</th></tr><tr><td>1</td></tr></table>')).to.deep.equal({});
  });

  it('explains how to save the page when the file has no subdivisions', async () => {
    try {
      await readSubdivisionsFromFile('README.md');
    } catch (error) {
      expect((error as Error).message).to.contain('Chrome or Firefox');
      return;
    }
    expect.fail('expected an error');
  });
});
