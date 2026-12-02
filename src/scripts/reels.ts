// Reels "fachada": solo la portada hasta que la persona toca ▶. Entonces se inserta el iframe de Instagram, invisible
// hasta que Instagram avisa por postMessage que cargó. Si no avisa en 6 s (bloqueador, red) o no hay conexión, se quita
// el iframe, vuelve el ▶ y aparece un aviso; el enlace "Ver en Instagram" queda siempre visible.
import { urlEmbed, esOrigenInstagram } from './embed';

const ESPERA = 6000;

function activar() {
  document.querySelectorAll<HTMLButtonElement>('[data-reel]').forEach((b) => {
    b.addEventListener('click', () => {
      const src = urlEmbed(b.dataset.reel ?? '');
      const tarjeta = b.closest<HTMLElement>('.reel');
      const marco = tarjeta?.querySelector<HTMLElement>('.reel-pantalla');
      const aviso = tarjeta?.querySelector<HTMLElement>('[data-reel-aviso]');
      if (!src || !marco || marco.querySelector('iframe')) return;
      if (aviso) aviso.hidden = true;
      if (!navigator.onLine) { if (aviso) aviso.hidden = false; return; }
      const f = document.createElement('iframe');
      f.src = src; f.title = b.dataset.titulo ?? 'Reel de Instagram'; f.loading = 'eager';
      f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.setAttribute('allowfullscreen', '');
      f.className = 'cargando';
      marco.append(f);
      b.hidden = true;
      const listo = (e: MessageEvent) => {
        if (!esOrigenInstagram(e.origin) || e.source !== f.contentWindow) return;
        f.classList.remove('cargando'); marco.classList.add('con-video'); clearTimeout(t); removeEventListener('message', listo);
      };
      addEventListener('message', listo);
      const t = setTimeout(() => {
        removeEventListener('message', listo); f.remove(); b.hidden = false; if (aviso) aviso.hidden = false;
      }, ESPERA);
    });
  });
}
document.addEventListener('astro:page-load', activar);
