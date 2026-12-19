import { transformerSourceLines } from '../lesson/source-lines.mjs';

export const V8_COMMIT = '9351623ab979362c65d7ece99c5dfed6fb05e26a';

export const v8Url = (p) =>
  `https://github.com/v8/v8/blob/${V8_COMMIT}/${p.startsWith('../') ? p.slice(3) : 'src/' + p}`;

export const transformerV8Lines = () => transformerSourceLines('v8', v8Url, 'src/');
