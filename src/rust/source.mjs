import { transformerSourceLines } from '../lesson/source-lines.mjs';

export const RUST_COMMIT = '0ef1bc386059596dada8fb65b50425aab2ea637a';
export const RUST_VERSION = '1.100.0';

export const rustUrl = (p) => `https://github.com/rust-lang/rust/blob/${RUST_COMMIT}/${p}`;

export const transformerRustLines = () => transformerSourceLines('rust', rustUrl, '');
