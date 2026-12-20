import { transformerSourceLines } from '../lesson/source-lines.mjs';

export const MONGO_TAG = 'r8.3.18';
export const MONGO_COMMIT = 'adc893b938ef2160b22e520632f0a8472bd5cc5a';

export const mongoUrl = (p) => `https://github.com/mongodb/mongo/blob/${MONGO_COMMIT}/src/${p}`;

export const transformerMongoLines = () => transformerSourceLines('mongo', mongoUrl, 'src/');
