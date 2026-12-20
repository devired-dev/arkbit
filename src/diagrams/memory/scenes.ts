import { GC_MEMORY } from '~/v8/gc/memory';
import { JVM_MEMORY } from '~/jvm/memory';
import { ANDROID_MEMORY } from '~/android/memory';
import { POSTGRES_MEMORY } from '~/postgres/memory';
import { MONGODB_MEMORY } from '~/mongodb/memory';
import { LINUX_MEMORY } from '~/linux/mm/memory';
import { SCHED_MEMORY } from '~/linux/sched/memory';

export const MEMORY = { ...GC_MEMORY, ...JVM_MEMORY, ...ANDROID_MEMORY, ...POSTGRES_MEMORY, ...MONGODB_MEMORY, ...LINUX_MEMORY, ...SCHED_MEMORY };
