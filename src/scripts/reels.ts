// Reels "fachada": solo la portada hasta que la persona toca ▶. Entonces se inserta el iframe de Instagram.
// El enlace "Ver en Instagram" queda siempre visible (sin conexión o si el navegador bloquea el embed).
import { urlEmbed } from './embed';

function activar() {
  document.querySelectorAll<HTMLButtonElement>('[data-reel]').forEach((b) => {
    b.addEventListener('click', () => {
      const src = urlEmbed(b.dataset.reel ?? '');
      const marco = b.closest('.reel')?.querySelector<HTMLElement>('.reel-pantalla');
      if (!src || !marco || !navigator.onLine || marco.querySelector('iframe')) return;
      const f = document.createElement('iframe');
      f.src = src; f.title = b.dataset.titulo ?? 'Reel de Instagram'; f.loading = 'lazy';
      f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.setAttribute('allowfullscreen', '');
      marco.append(f);
      marco.classList.add('con-video');
      b.hidden = true;
    });
  });
}
document.addEventListener('astro:page-load', activar);
