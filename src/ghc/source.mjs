import { transformerSourceLines } from '../lesson/source-lines.mjs';

export const GHC_COMMIT = '3f4d7d38b9661435bdde981451ac50c4335ed090';
export const GHC_VERSION = '9.10.3';

export const ghcUrl = (p) => `https://github.com/ghc/ghc/blob/${GHC_COMMIT}/${p}`;

export const transformerGhcLines = () => transformerSourceLines('ghc', ghcUrl, '');
