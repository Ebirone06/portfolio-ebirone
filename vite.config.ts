import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { metadataFor, pages, person, portrait, siteOrigin } from './src/data/seo';

const marker = '<!-- portfolio-metadata -->';

function escapeHtml(value: string) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function htmlHead(path: string) {
  const { title, description, canonical } = metadataFor(path);
  const image = siteOrigin + portrait;
  return [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<link rel="canonical" data-portfolio-canonical href="${canonical}" />`,
    '<meta name="robots" content="index, follow" />',
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Ebirone Michael" />',
    '<meta property="og:locale" content="en_IN" />',
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta property="og:image:alt" content="Portrait of Ebirone Michael" />',
    '<meta name="twitter:card" content="summary" />',
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    '<meta name="twitter:image:alt" content="Portrait of Ebirone Michael" />',
    `<script id="portfolio-person" type="${path === '/' ? 'application/ld+json' : 'application/json'}">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
}

function portfolioSeo(): Plugin {
  let output: string;
  return {
    name: 'portfolio-seo',
    configResolved(config) {
      output = resolve(config.root, config.build.outDir);
    },
    transformIndexHtml(html, context) {
      if (context.server) return html.replace(marker, htmlHead('/'));
    },
    async writeBundle() {
      const index = resolve(output, 'index.html');
      const template = await readFile(index, 'utf8');
      if (!template.includes(marker)) throw new Error('Missing portfolio metadata marker');
      await Promise.all(Object.keys(pages).map(async (path) => {
        const file = path === '/' ? index : resolve(output, `.${path}.html`);
        await mkdir(dirname(file), { recursive: true });
        await writeFile(file, template.replace(marker, htmlHead(path)));
      }));
      const urls = Object.keys(pages).map((path) => `  <url><loc>${siteOrigin}${path}</loc></url>`);
      await writeFile(resolve(output, 'sitemap.xml'), [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...urls,
        '</urlset>',
        '',
      ].join('\n'));
    },
  };
}

export default defineConfig({
  plugins: [react(), portfolioSeo()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    proxy: { '/api': 'http://127.0.0.1:4174' },
  },
});
