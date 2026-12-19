import { transformerSourceLines } from '../lesson/source-lines.mjs';

export const JDK_COMMIT = 'd748fac9683a445a8d76c40f132a83604df82efb';
export const JDK_VERSION = '25.0.5.1';

export const jdkUrl = (p) => `https://github.com/openjdk/jdk25u/blob/${JDK_COMMIT}/${p}`;

export const transformerJdkLines = () => transformerSourceLines('jdk', jdkUrl, '');
