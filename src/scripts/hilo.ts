// El hilo rojo. Solo este script oculta el estado inicial (.hilo-on en <html>): sin JS el hilo se ve completo.
// Con scroll-driven CSS el navegador anima solo; si no lo soporta, IntersectionObserver marca .is-tirado.
let io: IntersectionObserver | undefined;

function activar() {
  io?.disconnect();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const html = document.documentElement;
  html.classList.add('hilo-on');
  if (CSS.supports('animation-timeline: view()') || !('IntersectionObserver' in window)) {
    if (!CSS.supports('animation-timeline: view()')) html.classList.remove('hilo-on');
    return;
  }
  io = new IntersectionObserver((entradas) => {
    for (const e of entradas) if (e.isIntersecting) { e.target.classList.add('is-tirado'); io?.unobserve(e.target); }
  }, { rootMargin: '0px 0px -25% 0px' });
  document.querySelectorAll('[data-hilo-tramo], [data-mapa], [data-hilo-cierre]').forEach((el) => io!.observe(el));
}
document.addEventListener('astro:page-load', activar);
document.addEventListener('astro:before-swap', () => io?.disconnect());
