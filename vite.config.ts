import { copyFile } from 'node:fs/promises';
import { defineConfig } from 'vite';

const assets = ['logo-elias.png', 'planos.json', 'fachada.jpg', 'estrutura.jpg', 'obra-tropical-3.jpg', 'obra-firenze-maninho.jpg', 'obra-tropical-2.jpg'];

export default defineConfig({
  plugins: [{
    name: 'assets-da-landing-page',
    async closeBundle() {
      await Promise.all(assets.map(asset => copyFile(asset, 'dist/' + asset)));
    },
  }],
});
