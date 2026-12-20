import { transformerSourceLines } from '../lesson/source-lines.mjs';

export const PG_TAG = 'REL_18_7';
export const PG_COMMIT = 'f5c41f6681c910b3f69951bf6fb97c6d74605d25';

export const pgUrl = (p) => `https://github.com/postgres/postgres/blob/${PG_COMMIT}/src/${p}`;

export const transformerPostgresLines = () => transformerSourceLines('pg', pgUrl, 'src/');
