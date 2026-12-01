import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { copyFile } from 'node:fs/promises';
export default defineConfig({
  site: 'https://knightsriver.com', output: 'static', trailingSlash: 'always',
  integrations: [
    sitemap({ filter: page => !page.endsWith('/404/') }),
    {
      name: 'sitemap-xml-alias',
      hooks: {
        // Keep the conventional URL in sync with Astro's generated sitemap index.
        'astro:build:done': async ({ dir }) => {
          await copyFile(new URL('sitemap-index.xml', dir), new URL('sitemap.xml', dir));
        },
      },
    },
  ],
  devToolbar: { enabled: false },
});
