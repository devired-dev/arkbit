import v8 from '~/v8/symbols.json';
import react from '~/react/symbols.json';
import { v8Url } from '~/v8/source.mjs';
import { reactUrl } from '~/react/source.mjs';
import { url } from '~/site/url';

export interface Source { name: string; link: (p: string) => string; symbols: Record<string, string>; short: (p: string) => string }

const V8: Source = { name: 'V8', link: v8Url, symbols: v8, short: (p) => p };
const REACT: Source = { name: 'React', link: reactUrl, symbols: react, short: (p) => p.split('/').pop()! };

export const sourceOf = (pathname: string) => (pathname.startsWith(url('/react/')) ? REACT : V8);
