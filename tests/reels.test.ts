import { test } from 'node:test';
import assert from 'node:assert/strict';
import { urlEmbed } from '../src/scripts/embed.ts';

test('urlEmbed convierte un reel o post de Instagram en su URL de embed', () => {
  assert.equal(urlEmbed('https://www.instagram.com/irisgalvezlopez/reel/DC4flVBRm6t/'), 'https://www.instagram.com/reel/DC4flVBRm6t/embed');
  assert.equal(urlEmbed('https://www.instagram.com/p/DcnRHcmDqJ1/'), 'https://www.instagram.com/p/DcnRHcmDqJ1/embed');
});

test('urlEmbed devuelve null si no es un reel ni un post', () => {
  assert.equal(urlEmbed('https://www.instagram.com/irisgalvezlopez/'), null);
  assert.equal(urlEmbed('https://example.com/reel/x'), null);
});
