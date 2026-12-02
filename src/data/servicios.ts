/** Servicios de IG Producciones (orden y títulos del brief, sección Eventos). */
export type TipoEvento = 'gala' | 'corporativo' | 'premiacion' | 'capacitacion' | 'viaje' | 'animacion' | 'otro';

export interface Servicio { id: Exclude<TipoEvento, 'otro'>; titulo: string; corto: string; texto: string }

export const servicios: Servicio[] = [
  { id: 'gala', titulo: 'Galas y cenas con chefs', corto: 'Gala o cena con chefs', texto: 'Experiencias gastronómicas peruanas de alto nivel, con la cocina como protagonista.' },
  { id: 'corporativo', titulo: 'Eventos corporativos y aniversarios', corto: 'Evento corporativo o aniversario', texto: 'Producción integral: desde la idea hasta el último brindis, con animación incluida.' },
  { id: 'premiacion', titulo: 'Reconocimientos y premiaciones', corto: 'Reconocimiento o premiación', texto: 'Ceremonias con ritmo, emoción y el protocolo bien cuidado.' },
  { id: 'capacitacion', titulo: 'Capacitaciones y team building', corto: 'Capacitación o team building', texto: 'Talleres con enfoque en bienestar, buen trato y trabajo en equipo.' },
  { id: 'viaje', titulo: 'Rutas y viajes gastronómicos a Perú', corto: 'Ruta o viaje gastronómico a Perú', texto: 'Destinos con alma para grupos y empresas, de Lima al norte del Perú.' },
  { id: 'animacion', titulo: 'Animación y conducción', corto: 'Animación o conducción', texto: 'Iris frente al micrófono: eventos, programas y colaboraciones con marcas.' },
];

export const etiquetaTipo = (t: TipoEvento): string => (t === 'otro' ? 'Otro' : servicios.find((s) => s.id === t)!.corto);
