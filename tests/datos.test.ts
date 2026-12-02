import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { perfil } from '../src/data/perfil.ts';
import { servicios } from '../src/data/servicios.ts';
import { alianzas } from '../src/data/alianzas.ts';

test('6 servicios con ids únicos en el orden del brief', () => {
  assert.deepEqual(servicios.map((s) => s.id), ['gala', 'corporativo', 'premiacion', 'capacitacion', 'viaje', 'animacion']);
});

test('contacto literal', () => {
  assert.equal(perfil.whatsapp, '56950156807');
  assert.equal(perfil.correos.prensa, 'irisgalvez1912@gmail.com');
  assert.equal(perfil.correos.eventos, 'igproduccionesycapacitaciones@gmail.com');
  assert.deepEqual(perfil.roles, ['Animadora', 'Psicóloga', 'Embajadora Marca Perú', 'Gastronomía']);
});

test('ningún dato prohibido ni restos de otros clientes en src/data', () => {
  const prohibido = /Bustamante y Rivera|Cl[ií]nica Kennedy|Colegio Kennedy|más exitosa|paracasnegocios\.com|hardhat|andrea sazo/i;
  for (const f of readdirSync('src/data')) {
    const txt = readFileSync(`src/data/${f}`, 'utf8');
    assert.ok(!prohibido.test(txt), `${f}: ${txt.match(prohibido)?.[0]}`);
  }
  assert.ok(JSON.stringify(perfil).includes('Bustamante y Rivero'));
});

test('The World\'s 50 Best no figura como alianza', () => {
  assert.ok(alianzas.length >= 6);
  for (const a of alianzas) assert.ok(!/50 ?Best/i.test(a.nombre), a.nombre);
});

test('3 destinos con coordenadas dentro del mapa', async () => {
  const { destinos } = await import('../src/data/destinos.ts');
  assert.deepEqual(destinos.map((d) => d.id), ['chiclayo', 'lima', 'santiago']);
  for (const d of destinos) assert.ok(d.x >= 0 && d.x <= 100 && d.y >= 0 && d.y <= 100, d.id);
});
