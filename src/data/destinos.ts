/** Destinos del mapa (ruta del hilo rojo). x, y en el viewBox 0–100 del mapa Perú–Chile. `foto` = id en src/assets/fotos. */
export interface Destino { id: 'chiclayo' | 'lima' | 'santiago'; nombre: string; pais: string; frase: string; foto: string; alt: string; x: number; y: number }
export const destinos: Destino[] = [
  { id: 'chiclayo', nombre: 'Chiclayo', pais: 'Perú', frase: 'Una tierra que enamora: sabores del norte y plazas que no duermen.', foto: 'chiclayo', alt: 'Iris de noche frente a la catedral iluminada de Chiclayo', x: 11.4, y: 17.1 },
  { id: 'lima', nombre: 'Lima', pais: 'Perú', frase: 'Capital gastronómica: la gala de The World’s 50 Best 2026 se celebró aquí.', foto: 'lima', alt: 'Iris en la gala de The World’s 50 Best en Lima, junto al logo de Marca Perú', x: 29.6, y: 30.1 },
  { id: 'santiago', nombre: 'Santiago', pais: 'Chile', frase: 'Mi hogar: aquí nace cada evento, con la comunidad peruana en Chile.', foto: 'santiago', alt: 'Iris en la gala de The World’s 50 Best Vineyards en Santiago', x: 71, y: 82.7 },
];
