/** URL de embed de un reel o post de Instagram; null si la URL no es de uno. */
export function urlEmbed(url: string): string | null {
  const m = /^https:\/\/www\.instagram\.com\/(?:[\w.]+\/)?(reel|p)\/([\w-]+)\/?/.exec(url);
  return m ? `https://www.instagram.com/${m[1]}/${m[2]}/embed` : null;
}
