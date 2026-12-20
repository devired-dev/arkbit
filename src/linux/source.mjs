import { transformerSourceLines } from '../lesson/source-lines.mjs';

export const LX_TAG = 'v7.3';
export const LX_COMMIT = 'c03c1a14507dfaf8b856c2608f9ac216021fc222';
export const linuxUrl = (p) => `https://github.com/torvalds/linux/blob/${LX_COMMIT}/${p}`;
export const transformerLinuxLines = () => transformerSourceLines('lx', linuxUrl, '');
