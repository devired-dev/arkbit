import v8 from '~/v8/symbols.json';
import turboshaft from '~/v8/turboshaft/symbols.json';
import react from '~/react/symbols.json';
import rust from '~/rust/symbols.json';
import ghc from '~/ghc/symbols.json';
import jvm from '~/jvm/symbols.json';
import android from '~/android/symbols.json';
import postgres from '~/postgres/symbols.json';
import pix from '~/pix/symbols.json';
import mongodb from '~/mongodb/symbols.json';
import linux from '~/linux/symbols.json';
import { v8Url } from '~/v8/source.mjs';
import { reactUrl } from '~/react/source.mjs';
import { rustUrl } from '~/rust/source.mjs';
import { ghcUrl } from '~/ghc/source.mjs';
import { jdkUrl } from '~/jvm/source.mjs';
import { androidUrl } from '~/android/source.mjs';
import { pgUrl } from '~/postgres/source.mjs';
import { pixLabel, pixUrl } from '~/pix/source.mjs';
import { mongoUrl } from '~/mongodb/source.mjs';
import { linuxUrl } from '~/linux/source.mjs';
import { url } from '~/site/url';

export interface Source { base: string; name: string; link: (p: string) => string; symbols: Record<string, string>; short: (p: string) => string; sources?: string; credit?: string; label?: (p: string) => string }

const last = (p: string) => p.split('/').pop()!;
const SOURCES: Source[] = [
  { base: '/react/', name: 'React', link: reactUrl, symbols: react, short: last },
  { base: '/rust/', name: 'Rust', link: rustUrl, symbols: rust, short: last },
  { base: '/ghc/', name: 'GHC', link: ghcUrl, symbols: ghc, short: last },
  { base: '/jvm/', name: 'OpenJDK', link: jdkUrl, symbols: jvm, short: last },
  { base: '/android/', name: 'Android', link: androidUrl, symbols: android, short: last },
  { base: '/postgres/', name: 'PostgreSQL', link: pgUrl, symbols: postgres, short: last },
  {
    base: '/pix/', name: 'Pix', link: pixUrl, symbols: pix, short: pixLabel, label: pixLabel, sources: 'Nos documentos do Banco Central',
    credit: 'Os manuais, o catálogo de mensagens e a API Pix são do Banco Central do Brasil. Este site não tem vínculo com ele. Os documentos são atualizados com frequência e podem ter mudado.',
  },
  { base: '/mongodb/', name: 'MongoDB', link: mongoUrl, symbols: mongodb, short: last },
  { base: '/linux/', name: 'Linux', link: linuxUrl, symbols: linux, short: last },
  { base: '/v8/turboshaft/', name: 'V8', link: v8Url, symbols: turboshaft, short: (p) => p },
  { base: '/', name: 'V8', link: v8Url, symbols: v8, short: (p) => p },
];

export const sourceOf = (pathname: string) => SOURCES.find((s) => pathname.startsWith(url(s.base)))!;
