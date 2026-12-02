/** Destinos del mapa (ruta del hilo rojo). x, y en el viewBox 0–100 del mapa Perú–Chile. `foto` = id en src/assets/fotos. */
export interface Destino { id: 'chiclayo' | 'lima' | 'santiago'; nombre: string; pais: string; frase: string; foto: string; alt: string; credito: string; x: number; y: number }
export const destinos: Destino[] = [
  { id: 'chiclayo', nombre: 'Chiclayo', pais: 'Perú', frase: 'Una tierra que enamora: sabores del norte y plazas que no duermen.', foto: 'fondo-chiclayo', alt: 'Catedral de Chiclayo iluminada de noche, con Iris en la plaza', credito: 'Foto: Iris Gálvez López', x: 11.4, y: 17.1 },
  { id: 'lima', nombre: 'Lima', pais: 'Perú', frase: 'Capital gastronómica: la gala de The World’s 50 Best 2026 se celebró aquí.', foto: 'fondo-lima', alt: 'Acantilados de la Costa Verde de Lima frente al océano Pacífico', credito: 'Foto: Checo890 · CC BY-SA 3.0 · Wikimedia Commons', x: 29.6, y: 30.1 },
  { id: 'santiago', nombre: 'Santiago', pais: 'Chile', frase: 'Mi hogar: aquí nace cada evento, con la comunidad peruana en Chile.', foto: 'fondo-santiago', alt: 'Santiago desde el teleférico del cerro San Cristóbal, con la cordillera nevada', credito: 'Foto: Nbendersky · CC BY-SA 4.0 · Wikimedia Commons', x: 71, y: 82.7 },
];
