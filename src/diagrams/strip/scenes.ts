import { TURBOSHAFT_STRIPS } from '~/v8/turboshaft/strips';
import { JVM_STRIPS } from '~/jvm/strips';
import { RUST_STRIPS } from '~/rust/strips';

export const STRIPS = { ...TURBOSHAFT_STRIPS, ...JVM_STRIPS, ...RUST_STRIPS };
