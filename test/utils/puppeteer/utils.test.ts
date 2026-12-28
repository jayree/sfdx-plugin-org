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
import { escapeSelector } from '../../../src/utils/puppeteer/utils.js';

describe('escapeSelector', () => {
  it('escapes every colon', () => {
    expect(escapeSelector('#configurecountry:form:save')).to.equal('#configurecountry\\:form\\:save');
  });

  it('escapes backslashes, so that they do not cancel the escaping of a colon', () => {
    expect(escapeSelector('#a\\:b')).to.equal('#a\\\\\\:b');
  });

  it('does not change other characters', () => {
    expect(escapeSelector('.message.confirmM3 > a[href="x"]')).to.equal('.message.confirmM3 > a[href="x"]');
  });
});
