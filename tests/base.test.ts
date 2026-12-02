import { test } from 'node:test';
import assert from 'node:assert/strict';

test('ruta antepone el base path del sitio', async () => {
  const { rutaCon } = await import('../src/lib/ruta.ts');
  assert.equal(rutaCon('/iris-galvez-lopez/', '/#eventos'), '/iris-galvez-lopez/#eventos');
  assert.equal(rutaCon('/', '/sw.js'), '/sw.js');
});
