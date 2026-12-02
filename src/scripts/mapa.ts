// Mapa de destinos: un panel visible a la vez (Lima por defecto). Sin JS quedan los 3 paneles visibles.
function activar() {
  const raiz = document.querySelector<HTMLElement>('[data-mapa]');
  if (!raiz) return;
  const botones = [...raiz.querySelectorAll<HTMLButtonElement>('[data-destino]')];
  const paneles = [...raiz.querySelectorAll<HTMLElement>('[data-panel]')];
  const elegir = (id: string) => {
    for (const b of botones) b.setAttribute('aria-expanded', String(b.dataset.destino === id));
    for (const p of paneles) p.hidden = p.dataset.panel !== id;
  };
  for (const b of botones) {
    b.addEventListener('click', () => elegir(b.dataset.destino!));
    b.addEventListener('pointerenter', (e) => { if ((e as PointerEvent).pointerType === 'mouse') elegir(b.dataset.destino!); });
  }
  elegir('lima');
}
document.addEventListener('astro:page-load', activar);
