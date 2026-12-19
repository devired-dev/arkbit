import v8 from '~/v8/symbols.json';
import { v8Url } from '~/v8/source.mjs';

export interface Source { name: string; link: (p: string) => string; symbols: Record<string, string>; short: (p: string) => string }

const V8: Source = { name: 'V8', link: v8Url, symbols: v8, short: (p) => p };

export const sourceOf = (_: string) => V8;
