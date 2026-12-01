// Run with `npm test`. Node strips the TypeScript types from bib.ts itself.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { codeLinks, memberMatcher } from '../src/lib/bib.ts';

const isMember = memberMatcher([
  'Dr. Mohamed Shehata',
  'Mahmoud Soliman',
  'Ahmad Abdel-Qader',
]);

test('lab members are matched by full first name or initial', () => {
  assert.ok(isMember({ given: 'Mohamed S.', family: 'Shehata' }));
  assert.ok(isMember({ given: 'M. S.', family: 'Shehata' }));
  assert.ok(isMember({ given: 'M', family: 'Shehata' }));
  assert.ok(isMember({ given: 'Ahmad', family: 'Abdel-Qader' }));
});

test('other authors are not matched', () => {
  assert.ok(!isMember({ given: 'Mohamed', family: 'Mohamed' }));
  assert.ok(!isMember({ given: 'Mahmoud', family: 'Alaa' }));
  assert.ok(!isMember({ given: 'Ahmed', family: 'Shehata' })); // same surname, other first name
  assert.ok(!isMember({ family: 'Anand' }));
});

test('code links are read per entry', () => {
  const bib = `@article{a,\n  title = {A},\n  code = {https://github.com/x/a}\n}\n\n@article{b,\n  title = {B}\n}\n`;
  const links = codeLinks(bib);
  assert.equal(links.get('a'), 'https://github.com/x/a');
  assert.equal(links.has('b'), false);
});
