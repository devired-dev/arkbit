import { TURBOSHAFT_STRIPS } from '~/v8/turboshaft/strips';
import { JVM_STRIPS } from '~/jvm/strips';
import { RUST_STRIPS } from '~/rust/strips';
import { ANDROID_STRIPS } from '~/android/strips';
import { POSTGRES_STRIPS } from '~/postgres/strips';
import { PIX_STRIPS } from '~/pix/strips';
import { MONGODB_STRIPS } from '~/mongodb/strips';
import { LINUX_STRIPS } from '~/linux/mm/strips';

export const STRIPS = { ...TURBOSHAFT_STRIPS, ...JVM_STRIPS, ...RUST_STRIPS, ...ANDROID_STRIPS, ...POSTGRES_STRIPS, ...PIX_STRIPS, ...MONGODB_STRIPS, ...LINUX_STRIPS };
