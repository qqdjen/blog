import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import starlight from '@astrojs/starlight';
import { SITE_NAME, SITE_URL } from './src/lib/site.ts';

import tailwindcss from '@tailwindcss/vite';

// The deploy workflow sets these for GitHub Pages project pages (https://<owner>.github.io/<repo>/).
const BASE_PATH = process.env.BASE_PATH || undefined;

export default defineConfig({
  site: process.env.SITE_URL || SITE_URL,
  base: BASE_PATH,

  compressHTML: true,

  markdown: {
    shikiConfig: { theme: 'css-variables' },
  },

  integrations: [
    sitemap(),
    mdx(),
    starlight({
      title: SITE_NAME,
      disable404Route: true,
      pagefind: false,
      expressiveCode: false,
      titleDelimiter: '-',
      components: {
        Header: './src/components/book/BookHeader.astro',
        MobileMenuFooter: './src/components/book/BookMobileMenuFooter.astro',
        PageFrame: './src/components/book/BookFrame.astro',
        TwoColumnContent: './src/components/book/BookTwoColumn.astro',
        ThemeProvider: './src/components/layout/SiteRuntime.astro',
      },
      customCss: ['./src/components/book/book.css'],
      sidebar: [{ label: 'Chapters', items: [{ autogenerate: { directory: 'investing' } }] }],
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
