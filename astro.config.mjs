import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { transformerMetaHighlight } from '@shikijs/transformers';
import { ir, tree, theme } from './src/lib/code-theme.mjs';
import { transformerV8Lines } from './src/lib/v8-source.mjs';

export default defineConfig({
  integrations: [mdx()],
  trailingSlash: 'always',
  redirects: { '/maglev': '/v8/maglev/', '/maglev/[lesson]': '/v8/maglev/[lesson]' },
  markdown: {
    shikiConfig: { theme, langs: [ir, tree], transformers: [transformerMetaHighlight(), transformerV8Lines()] },
  },
});
