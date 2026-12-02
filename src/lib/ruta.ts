/** Antepone el base path (GitHub Pages: /iris-galvez-lopez) a una ruta interna. Usar en todo href/src interno. */
export const rutaCon = (base: string, p: string) => base.replace(/\/$/, '') + p;
export const ruta = (p: string) => rutaCon(import.meta.env.BASE_URL, p);
