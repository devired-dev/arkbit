import { transformerSourceLines } from '../lesson/source-lines.mjs';

export const REACT_COMMIT = '61aa00df822d0eb76d0362eb8b6fdd3527693efe';
export const REACT_VERSION = '19.3.1';

export const reactUrl = (p) => `https://github.com/facebook/react/blob/${REACT_COMMIT}/packages/${p}`;

export const transformerReactLines = () => transformerSourceLines('react', reactUrl, 'packages/');
