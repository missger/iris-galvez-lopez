// Destinos: tocar un punto del mapa lleva el scroll a esa parada del viaje (en la escena sticky).
// Sin escena (sin soporte o reduced-motion) solo enfoca la tarjeta de la parada.
const PARADAS = [0.08, 0.47, 0.92];

function activar() {
  const sec = document.querySelector<HTMLElement>('[data-viaje]');
  if (!sec) return;
  sec.querySelectorAll<HTMLButtonElement>('[data-parada]').forEach((b) => {
    b.addEventListener('click', () => {
      const i = Number(b.dataset.parada);
      const recorrido = sec.offsetHeight - innerHeight;
      if (recorrido > innerHeight * 0.5) {
        const top = sec.getBoundingClientRect().top + scrollY + recorrido * PARADAS[i];
        scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      } else {
        sec.querySelector<HTMLElement>(`.t${i}`)?.scrollIntoView({ block: 'center' });
      }
    });
  });
}
// Dirección del viaje: al subir, el avión se da vuelta (clase .de-vuelta) en vez de retroceder de cola.
let ultimoY = 0, pendiente = false;
function direccion() {
  if (pendiente) return; pendiente = true;
  requestAnimationFrame(() => {
    pendiente = false;
    const y = scrollY; const sec = document.querySelector<HTMLElement>('[data-viaje]');
    if (sec && Math.abs(y - ultimoY) > 4) { sec.classList.toggle('de-vuelta', y < ultimoY); ultimoY = y; }
  });
}
addEventListener('scroll', direccion, { passive: true });
document.addEventListener('astro:page-load', () => { ultimoY = scrollY; activar(); });
