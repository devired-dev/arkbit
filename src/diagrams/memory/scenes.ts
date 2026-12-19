import { GC_MEMORY } from '~/v8/gc/memory';
import { JVM_MEMORY } from '~/jvm/memory';

export const MEMORY = { ...GC_MEMORY, ...JVM_MEMORY };
