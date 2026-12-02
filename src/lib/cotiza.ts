/** "Crea tu evento": arma el mensaje (WhatsApp o correo) a partir de la solicitud. */
import { etiquetaTipo, type TipoEvento } from '../data/servicios.ts';

export interface Solicitud { tipo: TipoEvento | null; fecha: string; invitados: string; nombre: string; empresa: string; mensaje: string }

const SALUDO = 'Hola Iris, quiero crear un evento.';
const CAMPOS = [['fecha', 'Fecha'], ['invitados', 'Invitados'], ['nombre', 'Nombre'], ['empresa', 'Empresa'], ['mensaje', 'Mensaje']] as const;
const limpio = (s: string) => s.replace(/\s+/g, ' ').trim();

export function mensajeSolicitud(s: Solicitud): string {
  const lineas: string[] = [];
  if (s.tipo) lineas.push(`Tipo: ${etiquetaTipo(s.tipo)}`);
  for (const [k, rotulo] of CAMPOS) {
    const v = limpio(s[k]);
    if (v) lineas.push(`${rotulo}: ${v}`);
  }
  return lineas.length ? `${SALUDO}\n\n${lineas.join('\n')}` : SALUDO;
}

export const enlaceWhatsApp = (s: Solicitud, numero: string) =>
  `https://wa.me/${numero}?text=${encodeURIComponent(mensajeSolicitud(s))}`;

export const enlaceCorreo = (s: Solicitud, correo: string) => {
  const asunto = s.tipo ? `Solicitud de evento — ${etiquetaTipo(s.tipo)}` : 'Solicitud de evento';
  return `mailto:${correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(mensajeSolicitud(s))}`;
};

/** Qué hace Enter en un campo de la hoja: pasar al siguiente campo, al siguiente paso, o nada (enviar es solo con el botón). */
export function accionEnter(campo: number, totalCampos: number, paso: number, totalPasos: number): 'campo' | 'paso' | 'nada' {
  if (campo < totalCampos - 1) return 'campo';
  return paso < totalPasos - 1 ? 'paso' : 'nada';
}
