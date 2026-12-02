import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mensajeSolicitud, enlaceWhatsApp, enlaceCorreo, type Solicitud } from '../src/lib/cotiza.ts';

const completa: Solicitud = { tipo: 'gala', fecha: '15 de marzo 2027', invitados: '120', nombre: 'Ana Pérez', empresa: 'Kennedy', mensaje: 'Aniversario 25' };
const vacia: Solicitud = { tipo: null, fecha: '', invitados: '', nombre: '', empresa: '', mensaje: '' };

test('mensaje con todos los datos', () => {
  assert.equal(mensajeSolicitud(completa),
    'Hola Iris, quiero crear un evento.\n\nTipo: Gala o cena con chefs\nFecha: 15 de marzo 2027\nInvitados: 120\nNombre: Ana Pérez\nEmpresa: Kennedy\nMensaje: Aniversario 25');
});

test('campos vacíos o con solo espacios se omiten; todo vacío deja solo el saludo', () => {
  assert.equal(mensajeSolicitud(vacia), 'Hola Iris, quiero crear un evento.');
  const m = mensajeSolicitud({ ...vacia, tipo: 'capacitacion', fecha: '   ', invitados: '40' });
  assert.equal(m, 'Hola Iris, quiero crear un evento.\n\nTipo: Capacitación o team building\nInvitados: 40');
});

test('los saltos de línea dentro de un campo colapsan a un espacio', () => {
  const m = mensajeSolicitud({ ...vacia, empresa: '  Kennedy\n\nAuditores ', mensaje: 'línea 1\r\nlínea 2' });
  assert.ok(m.includes('\nEmpresa: Kennedy Auditores\nMensaje: línea 1 línea 2'));
});

test('enlace de WhatsApp con el texto completo codificado (& # ? ñ)', () => {
  const s: Solicitud = { ...completa, empresa: 'Ñuñoa & Cía #2?' };
  const url = enlaceWhatsApp(s, '56950156807');
  assert.ok(url.startsWith('https://wa.me/56950156807?text='));
  assert.ok(!url.includes(' ') && !url.includes('#'));
  assert.equal(decodeURIComponent(url.split('?text=')[1]), mensajeSolicitud(s));
});

test('enlace de correo con asunto por tipo y cuerpo codificado', () => {
  const url = enlaceCorreo({ ...completa, empresa: 'A & B' }, 'igproduccionesycapacitaciones@gmail.com');
  assert.ok(url.startsWith('mailto:igproduccionesycapacitaciones@gmail.com?subject='));
  const q = new URLSearchParams(url.split('?')[1].replace(/\+/g, '%2B'));
  assert.equal(q.get('subject'), 'Solicitud de evento — Gala o cena con chefs');
  assert.equal(q.get('body'), mensajeSolicitud({ ...completa, empresa: 'A & B' }));
  assert.equal(new URLSearchParams(enlaceCorreo(vacia, 'x@y.cl').split('?')[1]).get('subject'), 'Solicitud de evento');
});

test('Enter avanza al siguiente campo del paso; solo cambia de paso en el último campo; en el último paso nunca envía', async () => {
  const { accionEnter } = await import('../src/lib/cotiza.ts');
  assert.equal(accionEnter(0, 2, 1, 3), 'campo'); // Fecha → Invitados (no salta Invitados)
  assert.equal(accionEnter(1, 2, 1, 3), 'paso'); // Invitados → paso 3
  assert.equal(accionEnter(0, 3, 2, 3), 'campo'); // Nombre → Empresa (no envía)
  assert.equal(accionEnter(2, 3, 2, 3), 'nada'); // último campo del último paso: el envío es solo con el botón
});
