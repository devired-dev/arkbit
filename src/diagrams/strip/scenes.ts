import { TURBOSHAFT_STRIPS } from '~/v8/turboshaft/strips';
import { JVM_STRIPS } from '~/jvm/strips';

export const STRIPS = { ...TURBOSHAFT_STRIPS, ...JVM_STRIPS };
