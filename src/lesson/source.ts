import v8 from '~/v8/symbols.json';
import react from '~/react/symbols.json';
import { v8Url } from '~/v8/source.mjs';
import { reactUrl } from '~/react/source.mjs';
import { url } from '~/site/url';

export interface Source { base: string; name: string; link: (p: string) => string; symbols: Record<string, string>; short: (p: string) => string }

const last = (p: string) => p.split('/').pop()!;
const SOURCES: Source[] = [
  { base: '/react/', name: 'React', link: reactUrl, symbols: react, short: last },
  { base: '/', name: 'V8', link: v8Url, symbols: v8, short: (p) => p },
];

export const sourceOf = (pathname: string) => SOURCES.find((s) => pathname.startsWith(url(s.base)))!;
