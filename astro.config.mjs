import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { transformerMetaHighlight } from '@shikijs/transformers';
import { ir, tree, theme } from './src/lesson/code-theme.mjs';
import { transformerV8Lines } from './src/v8/source.mjs';
import { transformerReactLines } from './src/react/source.mjs';
import { transformerRustLines } from './src/rust/source.mjs';
import { transformerGhcLines } from './src/ghc/source.mjs';
import { transformerJdkLines } from './src/jvm/source.mjs';
import { transformerAndroidLines } from './src/android/source.mjs';
import { transformerPostgresLines } from './src/postgres/source.mjs';
import { transformerPixLines } from './src/pix/source.mjs';
import { transformerMongoLines } from './src/mongodb/source.mjs';
import { transformerLinuxLines } from './src/linux/source.mjs';

export default defineConfig({
  integrations: [mdx()],
  trailingSlash: 'always',
  markdown: {
    shikiConfig: { theme, langs: [ir, tree], transformers: [transformerMetaHighlight(), transformerV8Lines(), transformerReactLines(), transformerRustLines(), transformerGhcLines(), transformerJdkLines(), transformerAndroidLines(), transformerPostgresLines(), transformerPixLines(), transformerMongoLines(), transformerLinuxLines()] },
  },
});
